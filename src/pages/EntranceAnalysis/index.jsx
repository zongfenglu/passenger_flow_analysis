import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { DoorOpen, ArrowRight, Users, TrendingUp } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import RankTable from '../../components/common/RankTable'
import {
  entranceOverview, entranceFlow, entranceRank, entranceTrend,
  genderDist, ageDist, companionDist, top5Profiles
} from '../../data/mockData'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

const ENTRANCE_COLORS = ['#60a5fa', '#34d399', '#fbbf24', '#f472b6']

export default function EntranceAnalysis() {
  return (
    <div className="space-y-5">
      {/* Overview */}
      <div>
        <SectionHeader title="出入口客流总览" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard title="总进场人次" value={entranceOverview.totalVisits.toLocaleString()} unit="次" delta={8.2} icon={TrendingUp} color="blue" />
          <StatCard title="总进场人数" value={entranceOverview.totalVisitors.toLocaleString()} unit="人" delta={5.4} icon={Users} color="green" />
          <StatCard title="高峰时段" value={entranceOverview.peakHour} icon={DoorOpen} color="yellow" sub="今日流量最高时段" />
          <StatCard title="口均人次" value={entranceOverview.avgVisitsPerEntrance.toLocaleString()} unit="次" icon={ArrowRight} color="pink" sub="每出入口平均" />
        </div>
      </div>

      {/* Rank + Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="出入口客流排行及流向" />
          <div className="space-y-3">
            {entranceFlow.map((e, i) => (
              <div key={e.name} className="p-3 bg-[#162036] rounded-lg border border-[#1e3a5f]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: ENTRANCE_COLORS[i] }} />
                    <span className="text-sm font-medium text-white">{e.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-emerald-400">入 {e.in.toLocaleString()}</span>
                    <span className="text-gray-500">/</span>
                    <span className="text-red-400">出 {e.out.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <ArrowRight size={10} className="text-gray-500" />
                  <span>主要流向: {e.flow}</span>
                </div>
                <div className="mt-2 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(e.in / entranceOverview.totalVisits) * 100}%`, background: ENTRANCE_COLORS[i] }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="出入口客流趋势：进场人次、进场人数" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={entranceTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="north" name="北门" stroke={ENTRANCE_COLORS[0]} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="south" name="南门" stroke={ENTRANCE_COLORS[1]} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="east" name="东门" stroke={ENTRANCE_COLORS[2]} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="west" name="西门" stroke={ENTRANCE_COLORS[3]} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Guest Profile */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="chart-container">
          <SectionHeader title="性别分布" />
          <div className="flex items-center gap-4 py-2">
            <ResponsiveContainer width="55%" height={120}>
              <PieChart>
                <Pie data={genderDist} cx="50%" cy="50%" innerRadius={32} outerRadius={50} dataKey="value" paddingAngle={3}>
                  {genderDist.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {genderDist.map((d) => (
                <div key={d.name}>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                    <span className="text-xs text-gray-400">{d.name}</span>
                  </div>
                  <span className="text-base font-bold ml-3.5" style={{ color: d.color }}>{d.value}%</span>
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
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} />
              <Tooltip {...TOOLTIP_STYLE} />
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
                <span className="text-xs text-gray-400 w-10">{d.name}</span>
                <div className="flex-1 h-2 bg-[#1e3a5f] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
                </div>
                <span className="text-xs font-bold w-7 text-right" style={{ color: d.color }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="TOP5客群画像" />
          <div className="space-y-2">
            {top5Profiles.map((p, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="text-xs text-gray-500 w-3">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-gray-300 truncate">{p.label}</div>
                  <div className="h-1 bg-[#1e3a5f] rounded-full mt-0.5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(p.share / 20) * 100}%`, background: p.color }} />
                  </div>
                </div>
                <span className="text-xs font-bold flex-shrink-0" style={{ color: p.color }}>{p.share}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Entrance Comparison */}
      <div className="chart-container">
        <SectionHeader title="出入口客群对比" />
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={entranceRank} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="visits" name="进场人次" fill="#60a5fa" radius={[3, 3, 0, 0]} />
            <Bar dataKey="visitors" name="进场人数" fill="#34d399" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
