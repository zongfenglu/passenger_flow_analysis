import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import TodayLive from './pages/TodayLive'
import StoreAnalysis from './pages/StoreAnalysis'
import FloorAnalysis from './pages/FloorAnalysis'
import EntranceAnalysis from './pages/EntranceAnalysis'
import ZoneAnalysis from './pages/ZoneAnalysis'
import CustomerAnalysis from './pages/CustomerAnalysis'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/today" replace />} />
        <Route path="/today" element={<TodayLive />} />
        <Route path="/store" element={<StoreAnalysis />} />
        <Route path="/floor" element={<FloorAnalysis />} />
        <Route path="/entrance" element={<EntranceAnalysis />} />
        <Route path="/zone" element={<ZoneAnalysis />} />
        <Route path="/customer" element={<CustomerAnalysis />} />
      </Routes>
    </Layout>
  )
}
