// ── Helpers ──────────────────────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

const hours = Array.from({ length: 14 }, (_, i) => `${(i + 9).toString().padStart(2, '0')}:00`)

// ── Today Live ───────────────────────────────────────────────────────────────
export const todayOverview = {
  visits: 12480,
  visitors: 8320,
  visitsDelta: 8.2,
  visitorsDelta: 5.4,
  avgStay: 48,
  conversion: 66.7,
}

export const todayTrend = hours.map((h, i) => ({
  hour: h,
  visits: rand(400, 1200),
  visitors: rand(300, 900),
}))

export const genderDist = [
  { name: '女性', value: 58, color: '#f472b6' },
  { name: '男性', value: 42, color: '#60a5fa' },
]

export const ageDist = [
  { name: '18以下', value: 5, color: '#a78bfa' },
  { name: '18-25', value: 22, color: '#60a5fa' },
  { name: '26-35', value: 34, color: '#34d399' },
  { name: '36-45', value: 24, color: '#fbbf24' },
  { name: '46-55', value: 10, color: '#f87171' },
  { name: '55以上', value: 5, color: '#94a3b8' },
]

export const entranceRank = [
  { name: '北门主入口', visits: 4820, visitors: 3210, share: 38.6 },
  { name: '南门入口', visits: 3240, visitors: 2180, share: 25.9 },
  { name: '东门入口', visits: 2640, visitors: 1760, share: 21.1 },
  { name: '西门入口', visits: 1780, visitors: 1170, share: 14.4 },
]

export const entranceTrend = hours.map((h) => ({
  hour: h,
  north: rand(150, 500),
  south: rand(80, 320),
  east: rand(60, 280),
  west: rand(40, 180),
}))

// ── Store Analysis ────────────────────────────────────────────────────────────
export const storeAnalysis = {
  avgStayMin: 52,
  browseDepth: 4.2,
  formatCount: 3.1,
  totalVisits: 86420,
  totalVisitors: 54280,
  storeVisitors: 38960,
}

export const storeTrend = [
  { date: '4/20', visits: 11200, visitors: 7480, storeVisitors: 5360 },
  { date: '4/21', visits: 9800, visitors: 6530, storeVisitors: 4680 },
  { date: '4/22', visits: 13400, visitors: 8920, storeVisitors: 6400 },
  { date: '4/23', visits: 14800, visitors: 9870, storeVisitors: 7080 },
  { date: '4/24', visits: 16200, visitors: 10800, storeVisitors: 7740 },
  { date: '4/25', visits: 18600, visitors: 12400, storeVisitors: 8900 },
  { date: '4/26', visits: 12480, visitors: 8320, storeVisitors: 5960 },
]

export const companionDist = [
  { name: '独行', value: 34, color: '#60a5fa' },
  { name: '双人', value: 28, color: '#34d399' },
  { name: '家庭', value: 22, color: '#fbbf24' },
  { name: '朋友群', value: 16, color: '#f472b6' },
]

export const top5Profiles = [
  { label: '女性 26-35岁 双人出行', share: 18.2, color: '#f472b6' },
  { label: '女性 18-25岁 朋友群', share: 14.6, color: '#a78bfa' },
  { label: '家庭 36-45岁 3人+', share: 12.4, color: '#fbbf24' },
  { label: '男性 26-35岁 独行', share: 9.8, color: '#60a5fa' },
  { label: '女性 46-55岁 双人出行', share: 7.2, color: '#34d399' },
]

// ── Floor Analysis ────────────────────────────────────────────────────────────
export const floorOverview = [
  { floor: 'B1', visits: 18640, visitors: 12430, passVisits: 22100, storeVisits: 18640, climbRate: 100 },
  { floor: 'F1', visits: 24820, visitors: 16550, passVisits: 28600, storeVisits: 24820, climbRate: 100 },
  { floor: 'F2', visits: 19240, visitors: 12830, passVisits: 21800, storeVisits: 19240, climbRate: 77.5 },
  { floor: 'F3', visits: 14320, visitors: 9550, passVisits: 16400, storeVisits: 14320, climbRate: 57.7 },
  { floor: 'F4', visits: 9600, visitors: 6400, passVisits: 11200, storeVisits: 9600, climbRate: 38.7 },
]

export const floorStayDist = [
  { range: '0-10分钟', B1: 12, F1: 8, F2: 15, F3: 18, F4: 22 },
  { range: '10-20分钟', B1: 28, F1: 22, F2: 32, F3: 35, F4: 38 },
  { range: '20-30分钟', B1: 32, F1: 35, F2: 28, F3: 26, F4: 24 },
  { range: '30-60分钟', B1: 20, F1: 25, F2: 18, F3: 15, F4: 12 },
  { range: '60分钟+', B1: 8, F1: 10, F2: 7, F3: 6, F4: 4 },
]

export const floorTrend = hours.map((h) => ({
  hour: h,
  B1: rand(600, 1800),
  F1: rand(800, 2400),
  F2: rand(500, 1600),
  F3: rand(400, 1200),
  F4: rand(200, 800),
}))

// ── Entrance Analysis ─────────────────────────────────────────────────────────
export const entranceOverview = {
  totalVisits: 12480,
  totalVisitors: 8320,
  peakHour: '14:00',
  avgVisitsPerEntrance: 3120,
}

export const entranceFlow = [
  { name: '北门主入口', in: 4820, out: 4640, flow: '购物中心→停车场 62%' },
  { name: '南门入口', in: 3240, out: 3180, flow: '地铁站→购物中心 74%' },
  { name: '东门入口', in: 2640, out: 2580, flow: '写字楼→购物中心 58%' },
  { name: '西门入口', in: 1780, out: 1720, flow: '住宅区→购物中心 81%' },
]

// ── Zone Analysis ─────────────────────────────────────────────────────────────
export const zones = ['女装区A', '女装区B', '男装区', '童装区', '餐饮区', '电器区', '超市区', '美妆区']

export const zoneOverview = zones.map((z, i) => ({
  name: z,
  visits: rand(1200, 4800),
  visitors: rand(800, 3200),
  avgStay: rand(8, 35),
  entryRate: rand(45, 92),
  browseVisits: rand(600, 2400),
  browseRate: rand(30, 65),
}))

export const zoneFunnel = [
  { stage: '进场客流', value: 12480, rate: 100 },
  { stage: '进入区域', value: 9360, rate: 75.0 },
  { stage: '深逛客流', value: 5616, rate: 45.0 },
  { stage: '停留30s+', value: 3744, rate: 30.0 },
]

export const zoneFlow = [
  { from: '餐饮区', to: '超市区', value: 1240 },
  { from: '超市区', to: '餐饮区', value: 980 },
  { from: '女装区A', to: '女装区B', value: 860 },
  { from: '美妆区', to: '女装区A', value: 720 },
  { from: '男装区', to: '餐饮区', value: 540 },
]

export const zoneTrend = hours.map((h) => ({
  hour: h,
  女装区A: rand(80, 320),
  餐饮区: rand(120, 480),
  超市区: rand(100, 400),
  美妆区: rand(60, 240),
}))

// ── Customer Analysis ─────────────────────────────────────────────────────────
export const customerOverview = {
  visitCount: 12480,
  visitorCount: 8320,
  storeVisitCount: 9360,
  storeVisitorCount: 6240,
  storeGroupRatio: 75.0,
  browseGroupRatio: 45.0,
}

export const browseAnalysis = {
  avgStoreStay: 52,
  avgShopStay: 28,
  avgSingleStay: 12,
  avgDepth: 4.2,
}

export const visitTimePref = hours.map((h, i) => ({
  hour: h,
  ratio: [3, 4, 6, 8, 12, 15, 18, 22, 20, 16, 14, 12, 10, 8][i],
}))

export const formatPref = [
  { name: '餐饮美食', value: 28, color: '#f87171' },
  { name: '服装服饰', value: 24, color: '#60a5fa' },
  { name: '美妆个护', value: 18, color: '#f472b6' },
  { name: '数码电器', value: 14, color: '#fbbf24' },
  { name: '超市生鲜', value: 10, color: '#34d399' },
  { name: '其他', value: 6, color: '#94a3b8' },
]

export const brandPref = [
  { brand: '优衣库', category: '服装', visits: 2840, share: 22.8 },
  { brand: '星巴克', category: '餐饮', visits: 2160, share: 17.3 },
  { brand: '麦当劳', category: '餐饮', visits: 1920, share: 15.4 },
  { brand: 'H&M', category: '服装', visits: 1680, share: 13.5 },
  { brand: '屈臣氏', category: '美妆', visits: 1440, share: 11.5 },
  { brand: '苹果', category: '数码', visits: 1200, share: 9.6 },
]

// ── Heatmap Grid ──────────────────────────────────────────────────────────────
export const heatmapData = Array.from({ length: 10 }, (_, row) =>
  Array.from({ length: 16 }, (_, col) => ({
    row,
    col,
    value: Math.random(),
  }))
).flat()
