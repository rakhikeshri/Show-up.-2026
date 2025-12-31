import { getStorageData } from './storage'
import { getTodayDate } from './dateUtils'
import { getColorForScore } from './scoring'

export function calculateStreak(): number {
  const data = getStorageData()
  const today = getTodayDate()
  const [year, month, day] = today.split('-').map(Number)
  const todayDate = new Date(year, month - 1, day)
  
  let streak = 0
  let currentDate = new Date(todayDate)
  
  while (true) {
    const dateKey = formatDateKey(currentDate)
    const dayData = data[dateKey]
    
    if (dayData) {
      const color = getColorForScore(dayData.score)
      if (color !== 'neutral') {
        streak++
      } else {
        break
      }
    } else {
      break
    }
    
    currentDate.setDate(currentDate.getDate() - 1)
    if (currentDate.getFullYear() < 2026) break
  }
  
  return streak
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

