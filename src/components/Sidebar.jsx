import { NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  Activity, BarChart2, Building2, DoorOpen, Grid3X3, Users,
  ChevronDown, ChevronRight, Layers, Radio, X
} from 'lucide-react'
import clsx from 'clsx'

const menu = [
  {
    key: 'precise',
    label: '精准客流',
    icon: Activity,
    children: [
      { key: 'today', label: '今日实况', path: '/today', icon: Radio },
      { key: 'store', label: '全场分析', path: '/store', icon: BarChart2 },
      { key: 'floor', label: '楼层分析', path: '/floor', icon: Building2 },
      { key: 'entrance', label: '出入口分析', path: '/entrance', icon: DoorOpen },
      { key: 'zone', label: '区域分析', path: '/zone', icon: Grid3X3 },
      { key: 'customer', label: '顾客分析', path: '/customer', icon: Users },
    ],
  },
]

export default function Sidebar({ open, onClose }) {
  const location = useLocation()
  const [openGroups, setOpenGroups] = useState({ precise: true })

  return (
    <aside
      className={clsx(
        'w-56 flex-shrink-0 bg-[#162036] border-r border-[#1e3a5f] flex flex-col transition-transform duration-200',
        'fixed lg:static inset-y-0 left-0 z-30',
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}
    >
      {/* Logo */}
      <div className="h-14 flex items-center gap-2.5 px-4 border-b border-[#1e3a5f]">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
          <Layers size={15} className="text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-white leading-tight">智慧客流</div>
          <div className="text-[10px] text-gray-400">SmartFlow Analytics</div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden text-gray-500 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {menu.map((group) => {
          const GroupIcon = group.icon
          const isOpen = openGroups[group.key]
          return (
            <div key={group.key} className="mb-1">
              <button
                onClick={() => setOpenGroups((s) => ({ ...s, [group.key]: !s[group.key] }))}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/5 transition-colors"
              >
                <GroupIcon size={15} className="text-blue-400 flex-shrink-0" />
                <span className="flex-1 text-left">{group.label}</span>
                {isOpen ? <ChevronDown size={13} className="text-gray-500" /> : <ChevronRight size={13} className="text-gray-500" />}
              </button>
              {isOpen && (
                <div className="ml-3 mt-0.5 space-y-0.5 border-l border-[#1e3a5f] pl-3">
                  {group.children.map((item) => {
                    const ItemIcon = item.icon
                    return (
                      <NavLink
                        key={item.key}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                          clsx(
                            'flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-all',
                            isActive
                              ? 'bg-blue-600/20 text-blue-300 border border-blue-600/30'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          )
                        }
                      >
                        <ItemIcon size={13} className="flex-shrink-0" />
                        {item.label}
                      </NavLink>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#1e3a5f]">
        <div className="text-[10px] text-gray-500">数据更新: T+1小时</div>
        <div className="flex items-center gap-1 mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-400">摄像头全部在线</span>
        </div>
      </div>
    </aside>
  )
}
