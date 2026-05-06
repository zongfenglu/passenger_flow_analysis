import { useState, useRef, useEffect } from 'react'
import { Calendar, ChevronDown, X } from 'lucide-react'
import clsx from 'clsx'
import { useDateContext } from '../../context/DateContext'

const DISPLAY_DATE = {
  '今日': '2026-05-06',
  '昨日': '2026-05-05',
  '近7天': '2026-04-30 ~ 2026-05-06',
  '近30天': '2026-04-07 ~ 2026-05-06',
  '本月': '2026-05-01 ~ 2026-05-06',
  '上月': '2026-04-01 ~ 2026-04-30',
}

export default function DateFilter({ className }) {
  const { preset, changePreset, PRESETS } = useDateContext()
  const [pickerOpen, setPickerOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setPickerOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className={clsx('flex items-center gap-2 flex-wrap', className)} ref={ref}>
      <div className="flex items-center gap-1 bg-[#162036] rounded-lg p-1">
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => changePreset(p)}
            className={clsx(
              'px-3 py-1 rounded text-xs font-medium transition-all',
              preset === p ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
            )}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="relative">
        <button
          onClick={() => setPickerOpen(!pickerOpen)}
          className={clsx(
            'flex items-center gap-1.5 px-3 py-1.5 bg-[#162036] border rounded-lg text-xs text-gray-300 hover:border-blue-500 transition-colors',
            pickerOpen ? 'border-blue-500' : 'border-[#1e3a5f]'
          )}
        >
          <Calendar size={12} />
          <span>{DISPLAY_DATE[preset]}</span>
          <ChevronDown size={12} className={clsx('transition-transform', pickerOpen && 'rotate-180')} />
        </button>
        {pickerOpen && (
          <div className="absolute right-0 top-full mt-1 bg-[#162036] border border-[#1e3a5f] rounded-xl shadow-xl z-50 p-3 min-w-[200px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-white">快捷选择</span>
              <button onClick={() => setPickerOpen(false)} className="text-gray-500 hover:text-white">
                <X size={12} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => { changePreset(p); setPickerOpen(false) }}
                  className={clsx(
                    'text-xs px-2 py-1.5 rounded-lg text-left transition-all',
                    preset === p ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {p}
                  <div className="text-[9px] opacity-60 mt-0.5 leading-tight">{DISPLAY_DATE[p]}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
