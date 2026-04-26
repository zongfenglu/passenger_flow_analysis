import { heatmapData } from '../../data/mockData'

const getColor = (v) => {
  if (v < 0.2) return 'rgba(59,130,246,0.15)'
  if (v < 0.4) return 'rgba(59,130,246,0.35)'
  if (v < 0.6) return 'rgba(251,191,36,0.50)'
  if (v < 0.8) return 'rgba(249,115,22,0.70)'
  return 'rgba(239,68,68,0.90)'
}

const zones = [
  { label: '北门', x: 1, y: 0, w: 2, h: 1 },
  { label: '女装区A', x: 0, y: 1, w: 4, h: 3 },
  { label: '女装区B', x: 4, y: 1, w: 4, h: 3 },
  { label: '男装区', x: 8, y: 1, w: 4, h: 3 },
  { label: '美妆区', x: 12, y: 1, w: 4, h: 3 },
  { label: '餐饮区', x: 0, y: 4, w: 5, h: 3 },
  { label: '超市区', x: 5, y: 4, w: 6, h: 3 },
  { label: '电器区', x: 11, y: 4, w: 5, h: 3 },
  { label: '南门', x: 6, y: 9, w: 2, h: 1 },
]

export default function HeatMap({ title = '场内热力图' }) {
  const COLS = 16
  const ROWS = 10
  const CELL = 36

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-500 rounded-full" />
          <span className="text-sm font-semibold text-white">{title}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(59,130,246,0.35)' }} />低
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(251,191,36,0.5)' }} />中
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ background: 'rgba(239,68,68,0.9)' }} />高
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div
          className="relative"
          style={{ width: COLS * CELL, height: ROWS * CELL, minWidth: COLS * CELL }}
        >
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
          {zones.map((z) => (
            <div
              key={z.label}
              className="absolute border border-white/20 rounded flex items-center justify-center"
              style={{
                left: z.x * CELL,
                top: z.y * CELL,
                width: z.w * CELL,
                height: z.h * CELL,
              }}
            >
              <span className="text-[10px] font-medium text-white/80 text-center leading-tight px-1">
                {z.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
