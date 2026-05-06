import { createContext, useContext, useState, useCallback } from 'react'

const DateContext = createContext()

const PRESETS = ['今日', '昨日', '近7天', '近30天', '本月', '上月']

// Scale factors per preset relative to "今日" baseline
const SCALE = {
  '今日': 1,
  '昨日': 0.93,
  '近7天': 6.8,
  '近30天': 29.5,
  '本月': 26.2,
  '上月': 28.7,
}

export function DateProvider({ children }) {
  const [preset, setPreset] = useState('今日')
  const [customDate, setCustomDate] = useState(null)

  const scale = SCALE[preset] ?? 1

  const changePreset = useCallback((p) => {
    setPreset(p)
    setCustomDate(null)
  }, [])

  return (
    <DateContext.Provider value={{ preset, customDate, scale, changePreset, setCustomDate, PRESETS }}>
      {children}
    </DateContext.Provider>
  )
}

export const useDateContext = () => useContext(DateContext)
