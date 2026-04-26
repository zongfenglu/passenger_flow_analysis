import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, FunnelChart, Funnel, LabelList,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { Grid3X3, ArrowRight, Filter } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import RankTable from '../../components/common/RankTable'
import { zoneOverview, zoneFunnel, zoneFlow, zoneTrend, genderDist, ageDist, companionDist, top5Profiles } from '../../data/mockData'
import clsx from 'clsx'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

const ZONE_COLORS = ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#f87171', '#06b6d4', '#84cc16']
const zoneTypes = ['货架', '通道', '自定义区域']

export default function ZoneAnalysis() {
  const [activeType, setActiveType] = useState('货架')

  return (
    <div className="space-y-5">
      {/* Type Filter */}
      <div className="flex items-center gap-3">
        <Filter size={14} className="text-gray-400" />
        <span className="text-sm text-gray-400">区域类型：</span>
        <div className="flex items-center gap-1 bg-[#162036] rounded-lg p-1">
          {zoneTypes.map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={clsx(
                'px-3 py-1 rounded text-xs font-medium transition-all',
                activeType === t ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Stats */}
      <div>
        <SectionHeader title={`${activeType}客流总览`} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard title="总进入人次" value={zoneOverview.reduce((s, z) => s + z.visits, 0).toLocaleString()} unit="次" delta={6.8} color="blue" />
          <StatCard title="总进入人数" value={zoneOverview.reduce((s, z) => s + z.visitors, 0).toLocaleString()} unit="人" delta={4.2} color="green" />
          <StatCard title="平均停留时长" value={Math.round(zoneOverview.reduce((s, z) => s + z.avgStay, 0) / zoneOverview.length)} unit="分钟" color="yellow" />
          <StatCard title="平均进入率" value={Math.round(zoneOverview.reduce((s, z) => s + z.entryRate, 0) / zoneOverview.length)} unit="%" color="pink" />
        </div>
      </div>

      {/* Zone Rank */}
      <div className="chart-container">
        <SectionHeader title={`${activeType}客流排行：进入客流、深逛客流、进入率`} />
        <RankTable
          columns={[
            { key: 'name', label: '区域', highlight: true },
            { key: 'visits', label: '进入人次', align: 'right', render: (v) => <span className="text-blue-300 font-medium">{v.toLocaleString()}</span> },
            { key: 'visitors', label: '进入人数', align: 'right', render: (v) => <span className="text-emerald-300">{v.toLocaleString()}</span> },
            { key: 'browseVisits', label: '深逛人次', align: 'right', render: (v) => <span className="text-purple-300">{v.toLocaleString()}</span> },
            { key: 'avgStay', label: '均停留(分)', align: 'right', render: (v) => <span className="text-yellow-300">{v}</span> },
            { key: 'entryRate', label: '进入率', align: 'right', render: (v) => (
              <div className="flex items-center gap-1 justify-end">
                <div className="w-14 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${v}%` }} />
                </div>
                <span className="text-xs text-gray-400 w-7 text-right">{v}%</span>
              </div>
            )},
          ]}
          rows={zoneOverview}
        />
      </div>

      {/* Stay Dist + Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title={`${activeType}停留时长分布`} />
          <div className="space-y-3 mt-2">
            {['0-5分钟', '5-10分钟', '10-20分钟', '20-30分钟', '30分钟+'].map((range, i) => {
              const values = [22, 30, 28, 14, 6]
              return (
                <div key={range} className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-16">{range}</span>
                  <div className="flex-1 h-2.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${values[i]}%`, background: ZONE_COLORS[i] }}
                    />
                  </div>
                  <span className="text-xs font-bold w-8 text-right" style={{ color: ZONE_COLORS[i] }}>{values[i]}%</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="客流漏斗：客流人次→深逛人次→深逛率" />
          <div className="space-y-2 mt-2">
            {zoneFunnel.map((s, i) => (
              <div key={s.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-400">{s.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{s.value.toLocaleString()}</span>
                    <span className="text-xs text-blue-400">{s.rate}%</span>
                  </div>
                </div>
                <div className="relative h-8 bg-[#1e3a5f] rounded overflow-hidden" style={{ marginLeft: `${i * 6}%`, marginRight: `${i * 6}%` }}>
                  <div
                    className="absolute inset-y-0 left-0 flex items-center px-2"
                    style={{ width: `${s.rate}%`, background: ZONE_COLORS[i], opacity: 0.8 }}
                  />
                </div>
                {i < zoneFunnel.length - 1 && (
                  <div className="text-center text-xs text-gray-500 mt-0.5">
                    转化 {((zoneFunnel[i + 1].value / s.value) * 100).toFixed(1)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Guest Profile + Flow */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="chart-container xl:col-span-2">
          <SectionHeader title={`${activeType}客流流向：客流来源、客流去向`} />
          <div className="space-y-2 mt-1">
            {zoneFlow.map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 bg-[#162036] rounded-lg">
                <span className="text-sm font-medium text-blue-300 w-20 truncate">{f.from}</span>
                <ArrowRight size={14} className="text-gray-500 flex-shrink-0" />
                <span className="text-sm font-medium text-emerald-300 w-20 truncate">{f.to}</span>
                <div className="flex-1 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(f.value / 1400) * 100}%` }} />
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{f.value.toLocaleString()} 人次</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="客群分布" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={companionDist} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={3} label={({ name, value }) => `${name} ${value}%`} labelLine={{ stroke: '#4b5563', strokeWidth: 1 }}>
                {companionDist.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Zone Trend */}
      <div className="chart-container">
        <SectionHeader title={`${activeType}客流趋势：人次、人数`} />
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={zoneTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="女装区A" stroke="#f472b6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="餐饮区" stroke="#f87171" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="超市区" stroke="#34d399" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="美妆区" stroke="#a78bfa" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
