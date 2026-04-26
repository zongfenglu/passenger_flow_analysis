import { useLocation } from 'react-router-dom'
import { Bell, Settings, RefreshCw } from 'lucide-react'
import DateFilter from './common/DateFilter'

const titles = {
  '/today': { title: '今日实况', desc: '实时客流监控，T+1小时数据刷新' },
  '/store': { title: '全场分析', desc: '全场客流深度分析，T+1天数据更新' },
  '/floor': { title: '楼层分析', desc: '各楼层客流对比分析，T+1天数据更新' },
  '/entrance': { title: '出入口分析', desc: '出入口流量与属性分析，T+1天数据更新' },
  '/zone': { title: '区域分析', desc: '货架/通道/自定义区域客流分析，T+1天数据更新' },
  '/customer': { title: '顾客分析', desc: '顾客画像与行为偏好分析，T+1天数据更新' },
}

export default function Header() {
  const { pathname } = useLocation()
  const info = titles[pathname] || { title: '智慧客流', desc: '精准客流分析平台' }

  return (
    <header className="h-14 border-b border-[#1e3a5f] flex items-center px-5 gap-4 bg-[#162036]/50 backdrop-blur-sm flex-shrink-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="text-base font-bold text-white truncate">{info.title}</h1>
          <span className="hidden sm:inline text-xs text-gray-500">·</span>
          <span className="hidden sm:inline text-xs text-gray-400 truncate">{info.desc}</span>
        </div>
      </div>
      <DateFilter />
      <div className="flex items-center gap-1">
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors" title="刷新">
          <RefreshCw size={15} />
        </button>
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors relative">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <Settings size={15} />
        </button>
      </div>
    </header>
  )
}
