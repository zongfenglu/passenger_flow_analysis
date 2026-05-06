import { useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { Bell, Settings, RefreshCw, Menu, X, CheckCircle2, AlertCircle, Info } from 'lucide-react'
import clsx from 'clsx'
import DateFilter from './common/DateFilter'

const titles = {
  '/today': { title: '今日实况', desc: '实时客流监控，T+1小时数据刷新' },
  '/store': { title: '全场分析', desc: '全场客流深度分析，T+1天数据更新' },
  '/floor': { title: '楼层分析', desc: '各楼层客流对比分析，T+1天数据更新' },
  '/entrance': { title: '出入口分析', desc: '出入口流量与属性分析，T+1天数据更新' },
  '/zone': { title: '区域分析', desc: '货架/通道/自定义区域客流分析，T+1天数据更新' },
  '/customer': { title: '顾客分析', desc: '顾客画像与行为偏好分析，T+1天数据更新' },
}

const NOTIFICATIONS = [
  { id: 1, type: 'alert', title: '北门客流异常', desc: '14:00 北门人次超峰值 120%', time: '5分钟前', read: false },
  { id: 2, type: 'info', title: '数据已更新', desc: '今日实况数据已同步至 14:00', time: '12分钟前', read: false },
  { id: 3, type: 'success', title: '报表生成完成', desc: '4月月报已生成，可前往下载', time: '1小时前', read: true },
  { id: 4, type: 'info', title: '摄像头重连', desc: 'F3-03 摄像头已恢复在线', time: '2小时前', read: true },
]

const notifIcons = {
  alert: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  success: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
}

export default function Header({ onMenuToggle }) {
  const { pathname } = useLocation()
  const info = titles[pathname] || { title: '智慧客流', desc: '精准客流分析平台' }

  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState(NOTIFICATIONS)
  const [refreshing, setRefreshing] = useState(false)
  const notifRef = useRef(null)

  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleRefresh() {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1200)
  }

  function markAllRead() {
    setNotifications((ns) => ns.map((n) => ({ ...n, read: true })))
  }

  return (
    <header className="h-14 border-b border-[#1e3a5f] flex items-center px-4 gap-3 bg-[#162036]/50 backdrop-blur-sm flex-shrink-0">
      {/* Hamburger (mobile) */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="text-base font-bold text-white truncate">{info.title}</h1>
          <span className="hidden sm:inline text-xs text-gray-500">·</span>
          <span className="hidden sm:inline text-xs text-gray-400 truncate">{info.desc}</span>
        </div>
      </div>

      <DateFilter />

      <div className="flex items-center gap-1">
        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          title="刷新"
        >
          <RefreshCw size={15} className={clsx('transition-transform', refreshing && 'animate-spin')} />
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className={clsx(
              'p-2 rounded-lg transition-colors relative',
              notifOpen ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'
            )}
          >
            <Bell size={15} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-[#162036] border border-[#1e3a5f] rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#1e3a5f]">
                <span className="text-sm font-semibold text-white">通知</span>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-blue-400 hover:text-blue-300">
                      全部已读
                    </button>
                  )}
                  <button onClick={() => setNotifOpen(false)} className="text-gray-500 hover:text-white">
                    <X size={14} />
                  </button>
                </div>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => {
                  const { icon: NIcon, color, bg } = notifIcons[n.type]
                  return (
                    <div
                      key={n.id}
                      onClick={() => setNotifications((ns) => ns.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                      className={clsx(
                        'flex items-start gap-3 px-4 py-3 border-b border-[#1e3a5f]/40 cursor-pointer hover:bg-white/[0.03] transition-colors',
                        !n.read && 'bg-blue-500/[0.04]'
                      )}
                    >
                      <div className={clsx('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', bg)}>
                        <NIcon size={13} className={color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">{n.title}</span>
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5 truncate">{n.desc}</div>
                        <div className="text-[10px] text-gray-600 mt-0.5">{n.time}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="px-4 py-2 text-center">
                <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">查看全部通知</button>
              </div>
            </div>
          )}
        </div>

        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <Settings size={15} />
        </button>
      </div>
    </header>
  )
}
