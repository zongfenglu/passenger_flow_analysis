import clsx from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, unit = '', delta, deltaLabel = '较昨日', icon: Icon, color = 'blue', sub }) {
  const colors = {
    blue: 'text-blue-400',
    green: 'text-emerald-400',
    pink: 'text-pink-400',
    yellow: 'text-yellow-400',
    purple: 'text-purple-400',
  }

  return (
    <div className="stat-card flex flex-col gap-2 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-gray-400 truncate">{title}</span>
        {Icon && <Icon size={16} className={clsx(colors[color], 'flex-shrink-0')} />}
      </div>
      <div className="flex items-end gap-1.5">
        <span className={clsx('text-2xl font-bold tabular-nums', colors[color])}>{value}</span>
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
