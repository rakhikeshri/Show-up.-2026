'use client'

import { getDaysInMonth, MONTHS } from '@/utils/dateUtils'
import { getStorageData } from '@/utils/storage'
import { getColorForScore } from '@/utils/scoring'

interface MonthlySummaryProps {
  currentMonth: number
  onClose: () => void
}

export default function MonthlySummary({ currentMonth, onClose }: MonthlySummaryProps) {
  const year = 2026
  const daysInMonth = getDaysInMonth(currentMonth, year)
  const data = getStorageData()
  
  let trackedDays = 0
  let greenDays = 0
  let yellowDays = 0
  let redDays = 0
  let totalScore = 0
  
  for (let day = 1; day <= daysInMonth; day++) {
    const monthStr = String(currentMonth).padStart(2, '0')
    const dayStr = String(day).padStart(2, '0')
    const dateKey = `${year}-${monthStr}-${dayStr}`
    
    const dayData = data[dateKey]
    if (dayData) {
      trackedDays++
      totalScore += dayData.score
      
      const color = getColorForScore(dayData.score)
      if (color === 'good') greenDays++
      else if (color === 'okay') yellowDays++
      else if (color === 'bad') redDays++
    }
  }
  
  const avgConsistency = trackedDays > 0 ? Math.round(totalScore / trackedDays) : 0
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full max-h-[80vh] overflow-y-auto shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">
          {MONTHS[currentMonth - 1]} {year} Summary
        </h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Total tracked days:</span>
            <span className="font-medium text-gray-900">{trackedDays}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Green days:</span>
            <span className="font-medium text-green-600">{greenDays}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Yellow days:</span>
            <span className="font-medium text-yellow-600">{yellowDays}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Red days:</span>
            <span className="font-medium text-red-600">{redDays}</span>
          </div>
          
          <div className="flex justify-between pt-2 border-t border-gray-200">
            <span className="text-gray-600">Average consistency:</span>
            <span className="font-medium text-gray-900">{avgConsistency}%</span>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="mt-6 w-full px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  )
}

