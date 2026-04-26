import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { Users, Clock, Navigation, SlidersHorizontal, ChevronDown } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import SectionHeader from '../../components/common/SectionHeader'
import RankTable from '../../components/common/RankTable'
import { customerOverview, browseAnalysis, visitTimePref, formatPref, brandPref, genderDist, ageDist, companionDist } from '../../data/mockData'
import clsx from 'clsx'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a2744', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
}

const genderOpts = ['全部', '女性', '男性']
const ageOpts = ['全部', '18以下', '18-25', '26-35', '36-45', '46-55', '55以上']
const companionOpts = ['全部', '独行', '双人', '家庭', '朋友群']

function FilterSelect({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-gray-400">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-[#162036] border border-[#1e3a5f] text-xs text-gray-300 rounded-lg px-3 py-1.5 pr-7 focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>
    </div>
  )
}

export default function CustomerAnalysis() {
  const [gender, setGender] = useState('全部')
  const [age, setAge] = useState('全部')
  const [companion, setCompanion] = useState('全部')
  const [compareMode, setCompareMode] = useState(false)

  return (
    <div className="space-y-5">
      {/* Filter Panel */}
      <div className="chart-container">
        <div className="flex items-center gap-2 mb-3">
          <SlidersHorizontal size={14} className="text-blue-400" />
          <span className="text-sm font-semibold text-white">自定义目标客群筛选</span>
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={clsx('ml-auto text-xs px-3 py-1 rounded-lg border transition-all', compareMode ? 'border-blue-500 bg-blue-600/20 text-blue-300' : 'border-[#1e3a5f] text-gray-400 hover:text-white')}
          >
            {compareMode ? '退出对比' : '时段对比'}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <FilterSelect label="性别" options={genderOpts} value={gender} onChange={setGender} />
          <FilterSelect label="年龄" options={ageOpts} value={age} onChange={setAge} />
          <FilterSelect label="同行关系" options={companionOpts} value={companion} onChange={setCompanion} />
          <button className="text-xs px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors ml-auto">
            应用筛选
          </button>
        </div>
        {compareMode && (
          <div className="mt-3 pt-3 border-t border-[#1e3a5f] flex items-center gap-4">
            <span className="text-xs text-gray-400">对比时段：</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-blue-400 font-medium">时段A：今日 09:00-18:00</span>
              <span className="text-gray-500">vs</span>
              <span className="text-xs text-emerald-400 font-medium">时段B：昨日 09:00-18:00</span>
            </div>
          </div>
        )}
      </div>

      {/* Customer Overview */}
      <div>
        <SectionHeader title="顾客概览" />
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          <StatCard title="进场人次" value={customerOverview.visitCount.toLocaleString()} unit="次" delta={8.2} color="blue" />
          <StatCard title="进场人数" value={customerOverview.visitorCount.toLocaleString()} unit="人" delta={5.4} color="green" />
          <StatCard title="进店人次" value={customerOverview.storeVisitCount.toLocaleString()} unit="次" delta={7.1} color="purple" />
          <StatCard title="进店人数" value={customerOverview.storeVisitorCount.toLocaleString()} unit="人" delta={4.8} color="yellow" />
          <StatCard title="进店客群占比" value={customerOverview.storeGroupRatio} unit="%" color="pink" sub="进店/进场" />
          <StatCard title="深逛客群占比" value={customerOverview.browseGroupRatio} unit="%" color="blue" sub="深逛/进场" />
        </div>
      </div>

      {/* Browse Analysis */}
      <div>
        <SectionHeader title="游逛分析" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="stat-card text-center">
            <Clock size={20} className="text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-400">{browseAnalysis.avgStoreStay}</div>
            <div className="text-xs text-gray-400 mt-1">人均场内停留时长</div>
            <div className="text-xs text-gray-500 mt-0.5">分钟</div>
          </div>
          <div className="stat-card text-center">
            <Clock size={20} className="text-emerald-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-emerald-400">{browseAnalysis.avgShopStay}</div>
            <div className="text-xs text-gray-400 mt-1">人均逛店时长</div>
            <div className="text-xs text-gray-500 mt-0.5">分钟</div>
          </div>
          <div className="stat-card text-center">
            <Clock size={20} className="text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-yellow-400">{browseAnalysis.avgSingleStay}</div>
            <div className="text-xs text-gray-400 mt-1">人均单店停留时长</div>
            <div className="text-xs text-gray-500 mt-0.5">分钟</div>
          </div>
          <div className="stat-card text-center">
            <Navigation size={20} className="text-pink-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-pink-400">{browseAnalysis.avgDepth}</div>
            <div className="text-xs text-gray-400 mt-1">人均游逛深度</div>
            <div className="text-xs text-gray-500 mt-0.5">个区域</div>
          </div>
        </div>
      </div>

      {/* Time Preference */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="chart-container lg:col-span-2">
          <SectionHeader title="到访时段偏好" />
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={visitTimePref} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
              <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`, '到访占比']} />
              <Bar dataKey="ratio" name="到访占比" fill="#60a5fa" radius={[3, 3, 0, 0]}>
                {visitTimePref.map((d, i) => (
                  <Cell key={i} fill={d.ratio >= 20 ? '#f59e0b' : d.ratio >= 14 ? '#60a5fa' : '#3b82f650'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <SectionHeader title="客群画像分布" />
          <div className="space-y-2">
            {[
              { label: '性别', items: genderDist },
            ].map(({ label, items }) => (
              <div key={label}>
                <div className="text-xs text-gray-500 mb-1">{label}</div>
                <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                  {items.map((d) => (
                    <div key={d.name} className="rounded-full" style={{ flex: d.value, background: d.color }} title={`${d.name}: ${d.value}%`} />
                  ))}
                </div>
                <div className="flex justify-between mt-0.5">
                  {items.map((d) => (
                    <span key={d.name} className="text-[10px]" style={{ color: d.color }}>{d.name} {d.value}%</span>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-2">
              <div className="text-xs text-gray-500 mb-1">同行关系</div>
              <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                {companionDist.map((d) => (
                  <div key={d.name} className="rounded-full" style={{ flex: d.value, background: d.color }} title={`${d.name}: ${d.value}%`} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-2 mt-0.5">
                {companionDist.map((d) => (
                  <span key={d.name} className="text-[10px]" style={{ color: d.color }}>{d.name} {d.value}%</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Format + Brand Preference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="chart-container">
          <SectionHeader title="业态偏好" />
          <div className="flex items-start gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={formatPref} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={2}>
                  {formatPref.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5 pt-2">
              {formatPref.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-xs text-gray-300 flex-1 truncate">{d.name}</span>
                  <div className="w-12 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(d.value / 30) * 100}%`, background: d.color }} />
                  </div>
                  <span className="text-xs font-bold w-7 text-right" style={{ color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-container">
          <SectionHeader title="品牌偏好 TOP6" />
          <RankTable
            columns={[
              { key: 'brand', label: '品牌', highlight: true },
              { key: 'category', label: '业态', render: (v) => <span className="badge bg-blue-600/20 text-blue-300">{v}</span> },
              { key: 'visits', label: '到访人次', align: 'right', render: (v) => <span className="text-blue-300 font-medium">{v.toLocaleString()}</span> },
              { key: 'share', label: '占比', align: 'right', render: (v) => (
                <div className="flex items-center gap-1 justify-end">
                  <div className="w-10 h-1.5 bg-[#1e3a5f] rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(v / 23) * 100}%` }} />
                  </div>
                  <span className="text-xs text-gray-400">{v}%</span>
                </div>
              )},
            ]}
            rows={brandPref}
          />
        </div>
      </div>
    </div>
  )
}
