import {
  LineChart, Line, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts'
import { Building2, TrendingUp, Users, ArrowUp } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import HeatMap from '../../components/common/HeatMap'
import { floorOverview, floorStayDist, floorTrend, genderDist, ageDist, companionDist, top5Profiles } from '../../data/mockData'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

const FLOOR_COLORS = ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a78bfa']

export default function FloorAnalysis() {
  const totalVisits = floorOverview.reduce((s, f) => s + f.visits, 0)

  return (
    <div className="space-y-5">
      {/* Overview */}
      <div>
        <SectionHeader title="楼层客流总览" />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {floorOverview.map((f, i) => (
            <div key={f.floor} className="stat-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">{f.floor}层</span>
                <span className="text-xs font-medium px-1.5 py-0.5 rounded" style={{ background: FLOOR_COLORS[i] + '22', color: FLOOR_COLORS[i] }}>
                  {((f.visits / totalVisits) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="text-xl font-bold" style={{ color: FLOOR_COLORS[i] }}>{f.visits.toLocaleString()}</div>
              <div className="text-[10px] text-gray-500 mt-0.5">人次</div>
              <div className="mt-2 text-xs text-gray-400">{f.visitors.toLocaleString()} 人</div>
              {f.climbRate < 100 && (
                <div className="flex items-center gap-1 mt-1 text-xs text-yellow-400">
                  <ArrowUp size={10} />爬楼率 {f.climbRate}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floor Rank */}
      <div className="chart-container">
        <SectionHeader title="楼层客流排行：人次、人数、人次爬楼率、人数爬楼率" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1e3a5f]">
                {['排名', '楼层', '人次', '人数', '过店人次', '进店人次', '爬楼率'].map((h) => (
                  <th key={h} className="py-2 px-3 text-xs text-gray-400 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {floorOverview
                .slice()
                .sort((a, b) => b.visits - a.visits)
                .map((f, i) => {
                  const color = FLOOR_COLORS[floorOverview.indexOf(f)]
                  return (
                    <tr key={f.floor} className="border-b border-[#1e3a5f]/40 hover:bg-white/[0.02]">
                      <td className="py-2 px-3 text-gray-500 font-bold">{i + 1}</td>
                      <td className="py-2 px-3">
                        <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: color + '22', color }}>{f.floor}</span>
                      </td>
                      <td className="py-2 px-3 text-blue-300 font-medium">{f.visits.toLocaleString()}</td>
                      <td className="py-2 px-3 text-emerald-300">{f.visitors.toLocaleString()}</td>
                      <td className="py-2 px-3 text-gray-300">{f.passVisits.toLocaleString()}</td>
                      <td className="py-2 px-3 text-gray-300">{f.storeVisits.toLocaleString()}</td>
                      <td className="py-2 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${f.climbRate}%`, background: color }} />
                          </div>
                          <span className="text-xs" style={{ color }}>{f.climbRate}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stay Distribution */}
      <div className="chart-container">
        <SectionHeader title="楼层停留时长分布" />
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={floorStayDist} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="range" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit="%" />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            {['B1', 'F1', 'F2', 'F3', 'F4'].map((f, i) => (
              <Bar key={f} dataKey={f} name={f} fill={FLOOR_COLORS[i]} radius={[2, 2, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Guest Profile Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="楼层客群对比" />
          <div className="space-y-3">
            {floorOverview.map((f, i) => (
              <div key={f.floor} className="flex items-center gap-3">
                <span className="text-xs font-bold w-6 text-center py-0.5 rounded" style={{ background: FLOOR_COLORS[i] + '22', color: FLOOR_COLORS[i] }}>{f.floor}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-[10px] text-pink-400">女 58%</span>
                    <div className="flex-1 h-2 bg-[#1e3a5f] rounded-full overflow-hidden">
                      <div className="h-full bg-pink-400 rounded-full" style={{ width: '58%' }} />
                    </div>
                    <span className="text-[10px] text-blue-400">男 42%</span>
                  </div>
                  <div className="flex gap-0.5 h-1.5">
                    {ageDist.map((a) => (
                      <div key={a.name} className="rounded-full" style={{ flex: a.value, background: a.color, opacity: 0.8 }} />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-gray-400">{f.visitors.toLocaleString()}人</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="客流趋势：楼层客流人次/人数" />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={floorTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {['B1', 'F1', 'F2', 'F3', 'F4'].map((f, i) => (
                <Line key={f} type="monotone" dataKey={f} name={f} stroke={FLOOR_COLORS[i]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap */}
      <HeatMap title="各楼层热力图（F1）" />
    </div>
  )
}
