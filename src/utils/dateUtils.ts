export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function getTodayDate(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getCurrentYear(): number {
  return 2026
}

export function getCurrentMonth(): number {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth() + 1
  
  if (year < 2026) return 1
  if (year === 2026) return month
  return 12
}

export function getDaysInMonth(month: number, year: number): number {
  if (month < 1 || month > 12) return 31
  if (year < 2026) year = 2026
  return new Date(year, month, 0).getDate()
}

export function getFirstDayOfMonth(month: number, year: number): number {
  if (month < 1 || month > 12) return 0
  if (year < 2026) year = 2026
  return new Date(year, month - 1, 1).getDay()
}

export function formatDate(date: string): string {
  const [year, month, day] = date.split('-')
  const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
  return dateObj.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  })
}

export function isToday(date: string): boolean {
  return date === getTodayDate()
}

export function isPastDate(date: string): boolean {
  const today = getTodayDate()
  return date < today
}

export function isFutureDate(date: string): boolean {
  const today = getTodayDate()
  return date > today
}


