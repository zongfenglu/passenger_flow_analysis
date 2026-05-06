import { useState } from 'react'
import { heatmapData } from '../../data/mockData'
import { X, Users, Clock, TrendingUp } from 'lucide-react'

const getColor = (v) => {
  if (v < 0.2) return 'rgba(59,130,246,0.15)'
  if (v < 0.4) return 'rgba(59,130,246,0.35)'
  if (v < 0.6) return 'rgba(251,191,36,0.50)'
  if (v < 0.8) return 'rgba(249,115,22,0.70)'
  return 'rgba(239,68,68,0.90)'
}

const getLevel = (v) => {
  if (v < 0.2) return { label: '极低', color: 'text-blue-400' }
  if (v < 0.4) return { label: '低', color: 'text-blue-300' }
  if (v < 0.6) return { label: '中', color: 'text-yellow-400' }
  if (v < 0.8) return { label: '高', color: 'text-orange-400' }
  return { label: '极高', color: 'text-red-400' }
}

const ZONE_DATA = [
  { label: '北门', x: 1, y: 0, w: 2, h: 1, visits: 4820, visitors: 3210, avgStay: 2 },
  { label: '女装区A', x: 0, y: 1, w: 4, h: 3, visits: 3240, visitors: 2160, avgStay: 18 },
  { label: '女装区B', x: 4, y: 1, w: 4, h: 3, visits: 2980, visitors: 1990, avgStay: 22 },
  { label: '男装区', x: 8, y: 1, w: 4, h: 3, visits: 1860, visitors: 1240, avgStay: 14 },
  { label: '美妆区', x: 12, y: 1, w: 4, h: 3, visits: 2640, visitors: 1760, avgStay: 26 },
  { label: '餐饮区', x: 0, y: 4, w: 5, h: 3, visits: 4120, visitors: 2750, avgStay: 35 },
  { label: '超市区', x: 5, y: 4, w: 6, h: 3, visits: 3580, visitors: 2390, avgStay: 28 },
  { label: '电器区', x: 11, y: 4, w: 5, h: 3, visits: 1480, visitors: 990, avgStay: 20 },
  { label: '南门', x: 6, y: 9, w: 2, h: 1, visits: 3180, visitors: 2120, avgStay: 1 },
]

function ZoneDetail({ zone, onClose }) {
  const avgValue = heatmapData
    .filter((d) => d.col >= zone.x && d.col < zone.x + zone.w && d.row >= zone.y && d.row < zone.y + zone.h)
    .reduce((sum, d) => sum + d.value, 0) / (zone.w * zone.h)
  const level = getLevel(avgValue)

  return (
    <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 rounded-lg">
      <div className="bg-[#1a2744] border border-[#1e3a5f] rounded-xl p-4 w-56 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-white">{zone.label}</span>
          <button onClick={onClose} className="text-gray-500 hover:text-white">
            <X size={14} />
          </button>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} className="text-blue-400" />
            <span className="text-xs text-gray-400">热度等级</span>
            <span className={`text-xs font-bold ml-auto ${level.color}`}>{level.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={13} className="text-emerald-400" />
            <span className="text-xs text-gray-400">进入人次</span>
            <span className="text-xs font-bold text-emerald-400 ml-auto">{zone.visits.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={13} className="text-pink-400" />
            <span className="text-xs text-gray-400">进入人数</span>
            <span className="text-xs font-bold text-pink-400 ml-auto">{zone.visitors.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={13} className="text-yellow-400" />
            <span className="text-xs text-gray-400">平均停留</span>
            <span className="text-xs font-bold text-yellow-400 ml-auto">{zone.avgStay} 分钟</span>
          </div>
          <div className="mt-1 pt-2 border-t border-[#1e3a5f]">
            <div className="flex h-2 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${avgValue * 100}%`, background: getColor(avgValue) }} />
              <div className="h-full flex-1 bg-[#1e3a5f]" />
            </div>
            <div className="text-[10px] text-gray-500 mt-1">热力值 {(avgValue * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HeatMap({ title = '场内热力图' }) {
  const COLS = 16
  const ROWS = 10
  const CELL = 36
  const [selectedZone, setSelectedZone] = useState(null)
  const [hoveredZone, setHoveredZone] = useState(null)

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-500 rounded-full" />
          <span className="text-sm font-semibold text-white">{title}</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          {selectedZone && (
            <button
              onClick={() => setSelectedZone(null)}
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <X size={11} />关闭详情
            </button>
          )}
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(59,130,246,0.35)' }} />低
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(251,191,36,0.5)' }} />中
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(239,68,68,0.9)' }} />高
          </span>
          <span className="text-gray-600">点击区域查看详情</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div
          className="relative"
          style={{ width: COLS * CELL, height: ROWS * CELL, minWidth: COLS * CELL }}
        >
          {selectedZone && (
            <ZoneDetail zone={selectedZone} onClose={() => setSelectedZone(null)} />
          )}
          {/* Heat cells */}
          {heatmapData.map((d, i) => (
            <div
              key={i}
              className="absolute rounded-sm"
              style={{
                left: d.col * CELL + 1,
                top: d.row * CELL + 1,
                width: CELL - 2,
                height: CELL - 2,
                background: getColor(d.value),
              }}
            />
          ))}
          {/* Zone overlays */}
          {ZONE_DATA.map((z) => {
            const isHovered = hoveredZone?.label === z.label
            return (
              <div
                key={z.label}
                className="absolute border rounded flex items-center justify-center cursor-pointer transition-all duration-150"
                style={{
                  left: z.x * CELL,
                  top: z.y * CELL,
                  width: z.w * CELL,
                  height: z.h * CELL,
                  borderColor: isHovered ? 'rgba(96,165,250,0.8)' : 'rgba(255,255,255,0.2)',
                  background: isHovered ? 'rgba(96,165,250,0.08)' : 'transparent',
                }}
                onMouseEnter={() => setHoveredZone(z)}
                onMouseLeave={() => setHoveredZone(null)}
                onClick={() => setSelectedZone(z)}
              >
                <span className="text-[10px] font-medium text-center leading-tight px-1 pointer-events-none select-none"
                  style={{ color: isHovered ? 'rgba(147,197,253,1)' : 'rgba(255,255,255,0.8)' }}
                >
                  {z.label}
                  {isHovered && (
                    <span className="block text-[9px] text-blue-300/70 mt-0.5">
                      {z.visits.toLocaleString()}人次
                    </span>
                  )}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
