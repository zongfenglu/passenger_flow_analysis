import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { Users, TrendingUp, Clock, Percent } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import RankTable from '../../components/common/RankTable'
import HeatMap from '../../components/common/HeatMap'
import {
  todayOverview, todayTrend, genderDist, ageDist,
  entranceRank, entranceTrend
} from '../../data/mockData'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

export default function TodayLive() {
  return (
    <div className="space-y-5">
      {/* Overview */}
      <div>
        <SectionHeader title="客流实况总览" action={<span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />实时更新</span>} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard title="今日进店人次" value={todayOverview.visits.toLocaleString()} unit="次" delta={todayOverview.visitsDelta} icon={TrendingUp} color="blue" />
          <StatCard title="今日进店人数" value={todayOverview.visitors.toLocaleString()} unit="人" delta={todayOverview.visitorsDelta} icon={Users} color="green" />
          <StatCard title="平均停留时长" value={todayOverview.avgStay} unit="分钟" icon={Clock} color="yellow" sub="较昨日 +3 分钟" />
          <StatCard title="进店转化率" value={todayOverview.conversion} unit="%" icon={Percent} color="pink" sub="人数/人次" />
        </div>
      </div>

      {/* Trend */}
      <div className="chart-container">
        <SectionHeader title="客流趋势：分时段进场人次/人数" />
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={todayTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="visits" name="进场人次" stroke="#60a5fa" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="visitors" name="进场人数" stroke="#34d399" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Gender + Age */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="客群分布：性别" />
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie data={genderDist} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" paddingAngle={3}>
                  {genderDist.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {genderDist.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-xs text-gray-300">{d.name}</span>
                  <span className="text-sm font-bold ml-auto" style={{ color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="客群分布：年龄" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={ageDist} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
              <Bar dataKey="value" name="占比" radius={[3, 3, 0, 0]}>
                {ageDist.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Entrance Rank */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="出入口客流排行" />
          <RankTable
            columns={[
              { key: 'name', label: '出入口', highlight: true },
              { key: 'visits', label: '人次', align: 'right', render: (v) => <span className="text-blue-300 font-medium">{v.toLocaleString()}</span> },
              { key: 'visitors', label: '人数', align: 'right', render: (v) => <span className="text-emerald-300">{v.toLocaleString()}</span> },
              { key: 'share', label: '占比', align: 'right', render: (v) => (
                <div className="flex items-center gap-1 justify-end">
                  <div className="w-12 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${v}%` }} />
                  </div>
                  <span className="text-gray-400 text-xs w-8 text-right">{v}%</span>
                </div>
              )},
            ]}
            rows={entranceRank}
          />
        </div>

        <div className="chart-container">
          <SectionHeader title="出入口客流属性分析：性别 / 年龄" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={entranceRank} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} width={72} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="visits" name="人次" fill="#60a5fa" radius={[0, 3, 3, 0]} />
              <Bar dataKey="visitors" name="人数" fill="#34d399" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Entrance Trend */}
      <div className="chart-container">
        <SectionHeader title="出入口客流人次时段趋势" />
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={entranceTrend} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="north" name="北门" stroke="#60a5fa" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="south" name="南门" stroke="#34d399" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="east" name="东门" stroke="#fbbf24" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="west" name="西门" stroke="#f472b6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Heatmap */}
      <HeatMap title="全场实时热力图" />
    </div>
  )
}
