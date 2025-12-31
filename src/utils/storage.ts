const STORAGE_KEY = 'consistency-2026'
const ONBOARDING_KEY = 'consistency-onboarding-seen'

export interface DayData {
  completed: number
  total: number
  score: number
  label: string
}

export interface ConsistencyData {
  [date: string]: DayData
}

export function getStorageData(): ConsistencyData {
  if (typeof window === 'undefined') return {}
  
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) return {}
  
  try {
    return JSON.parse(data)
  } catch {
    return {}
  }
}

export function saveStorageData(data: ConsistencyData): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getDayData(date: string): DayData | null {
  const data = getStorageData()
  return data[date] || null
}

export function saveDayData(date: string, dayData: DayData): void {
  const data = getStorageData()
  data[date] = dayData
  saveStorageData(data)
}

export function hasSeenOnboarding(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(ONBOARDING_KEY) === 'true'
}

export function markOnboardingSeen(): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ONBOARDING_KEY, 'true')
}

export function exportData(): string {
  const data = getStorageData()
  return JSON.stringify(data, null, 2)
}

