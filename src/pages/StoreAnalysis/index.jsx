import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { Clock, Layers, Navigation, Users } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import RankTable from '../../components/common/RankTable'
import HeatMap from '../../components/common/HeatMap'
import {
  storeAnalysis, storeTrend, genderDist, ageDist,
  companionDist, top5Profiles, entranceRank, entranceTrend
} from '../../data/mockData'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

export default function StoreAnalysis() {
  return (
    <div className="space-y-5">
      {/* Browse Analysis */}
      <div>
        <SectionHeader title="逛店分析" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard title="场内平均停留时长" value={storeAnalysis.avgStayMin} unit="分钟" icon={Clock} color="blue" sub="较上周 +4 分钟" />
          <StatCard title="游逛深度" value={storeAnalysis.browseDepth} unit="个区域" icon={Navigation} color="purple" sub="人均经过区域数" />
          <StatCard title="游逛业态数" value={storeAnalysis.formatCount} unit="个" icon={Layers} color="yellow" sub="人均到访业态" />
          <StatCard title="进店客户数" value={storeAnalysis.storeVisitors.toLocaleString()} unit="人" delta={6.2} icon={Users} color="green" />
        </div>
      </div>

      {/* Guest Profile */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="chart-container">
          <SectionHeader title="性别分布" />
          <div className="flex items-center justify-center gap-4 py-2">
            <ResponsiveContainer width="60%" height={130}>
              <PieChart>
                <Pie data={genderDist} cx="50%" cy="50%" innerRadius={36} outerRadius={55} dataKey="value" paddingAngle={3}>
                  {genderDist.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5">
              {genderDist.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-xs text-gray-400">{d.name}</span>
                  <span className="text-sm font-bold ml-1" style={{ color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="年龄分布" />
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={ageDist} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} unit="%" />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
              <Bar dataKey="value" name="占比" radius={[3, 3, 0, 0]}>
                {ageDist.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <SectionHeader title="同行关系" />
          <div className="space-y-2 mt-1">
            {companionDist.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="text-xs text-gray-400 w-12">{d.name}</span>
                <div className="flex-1 h-2 bg-[#1e3a5f] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
                </div>
                <span className="text-xs font-bold w-8 text-right" style={{ color: d.color }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="TOP5客群画像" />
          <div className="space-y-2">
            {top5Profiles.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-3">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-300 truncate">{p.label}</div>
                  <div className="h-1 bg-[#1e3a5f] rounded-full mt-1 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(p.share / 20) * 100}%`, background: p.color }} />
                  </div>
                </div>
                <span className="text-xs font-bold flex-shrink-0" style={{ color: p.color }}>{p.share}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Trend */}
      <div className="chart-container">
        <SectionHeader title="客流趋势：进场人次、进场人数、进店人数" />
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={storeTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="visits" name="进场人次" stroke="#60a5fa" strokeWidth={2} dot={{ r: 3, fill: '#60a5fa' }} />
            <Line type="monotone" dataKey="visitors" name="进场人数" stroke="#34d399" strokeWidth={2} dot={{ r: 3, fill: '#34d399' }} />
            <Line type="monotone" dataKey="storeVisitors" name="进店人数" stroke="#f472b6" strokeWidth={2} dot={{ r: 3, fill: '#f472b6' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Entrance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="出入口客流排行及流向" />
          <RankTable
            columns={[
              { key: 'name', label: '出入口', highlight: true },
              { key: 'visits', label: '人次', align: 'right', render: (v) => <span className="text-blue-300 font-medium">{v.toLocaleString()}</span> },
              { key: 'visitors', label: '人数', align: 'right', render: (v) => <span className="text-emerald-300">{v.toLocaleString()}</span> },
              { key: 'share', label: '占比', align: 'right', render: (v) => <span className="text-gray-400">{v}%</span> },
            ]}
            rows={entranceRank}
          />
        </div>

        <div className="chart-container">
          <SectionHeader title="出入口客流分布：性别、年龄、同行分布" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={companionDist} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit="%" />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
              <Bar dataKey="value" name="占比" radius={[4, 4, 0, 0]}>
                {companionDist.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap */}
      <HeatMap title="场内热力图" />
    </div>
  )
}
