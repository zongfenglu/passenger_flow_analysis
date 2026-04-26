import { useState } from 'react'
import { Calendar, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

const presets = ['今日', '昨日', '近7天', '近30天', '本月', '上月']

export default function DateFilter({ className }) {
  const [active, setActive] = useState('今日')

  return (
    <div className={clsx('flex items-center gap-2 flex-wrap', className)}>
      <div className="flex items-center gap-1 bg-[#162036] rounded-lg p-1">
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => setActive(p)}
            className={clsx(
              'px-3 py-1 rounded text-xs font-medium transition-all',
              active === p ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
            )}
          >
            {p}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162036] border border-[#1e3a5f] rounded-lg text-xs text-gray-300 hover:border-blue-500 transition-colors">
        <Calendar size={12} />
        <span>2026-04-26</span>
        <ChevronDown size={12} />
      </button>
    </div>
  )
}
