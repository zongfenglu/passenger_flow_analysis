import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

function useCountUp(target, duration = 800) {
  const [display, setDisplay] = useState(target)
  const prevRef = useRef(target)
  const rafRef = useRef(null)

  useEffect(() => {
    const from = prevRef.current
    const to = typeof target === 'number' ? target : parseFloat(String(target).replace(/,/g, '')) || 0
    const fromNum = typeof from === 'number' ? from : parseFloat(String(from).replace(/,/g, '')) || 0

    if (fromNum === to || typeof target !== 'number') {
      setDisplay(target)
      prevRef.current = target
      return
    }

    const isFloat = !Number.isInteger(to)
    const decimals = isFloat ? (String(to).split('.')[1]?.length ?? 1) : 0
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      const cur = fromNum + (to - fromNum) * ease
      setDisplay(isFloat ? parseFloat(cur.toFixed(decimals)) : Math.round(cur))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        prevRef.current = to
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return display
}

const colors = {
  blue: 'text-blue-400',
  green: 'text-emerald-400',
  pink: 'text-pink-400',
  yellow: 'text-yellow-400',
  purple: 'text-purple-400',
}

export default function StatCard({ title, value, unit = '', delta, deltaLabel = '较昨日', icon: Icon, color = 'blue', sub }) {
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : value
  const isNumeric = !isNaN(numericValue)
  const animated = useCountUp(isNumeric ? numericValue : 0)
  const displayValue = isNumeric
    ? (Number.isInteger(numericValue) ? animated.toLocaleString() : animated.toFixed(String(numericValue).split('.')[1]?.length ?? 1))
    : value

  return (
    <div className="stat-card flex flex-col gap-2 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-gray-400 truncate">{title}</span>
        {Icon && <Icon size={16} className={clsx(colors[color], 'flex-shrink-0')} />}
      </div>
      <div className="flex items-end gap-1.5">
        <span className={clsx('text-2xl font-bold tabular-nums', colors[color])}>{displayValue}</span>
        {unit && <span className="text-xs text-gray-400 mb-0.5">{unit}</span>}
      </div>
      {delta !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          {delta >= 0 ? (
            <TrendingUp size={12} className="text-emerald-400" />
          ) : (
            <TrendingDown size={12} className="text-red-400" />
          )}
          <span className={delta >= 0 ? 'text-emerald-400' : 'text-red-400'}>
            {delta >= 0 ? '+' : ''}{delta}%
          </span>
          <span className="text-gray-500">{deltaLabel}</span>
        </div>
      )}
      {sub && <div className="text-xs text-gray-500">{sub}</div>}
    </div>
  )
}
