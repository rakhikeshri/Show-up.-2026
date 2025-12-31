'use client'

import { useState, useEffect } from 'react'
import { IoCalendar, IoCalendarOutline, IoStatsChart, IoSettings } from 'react-icons/io5'
import { MONTHS } from '@/utils/dateUtils'
import { calculateStreak } from '@/utils/streak'
import MonthlySummary from './MonthlySummary'
import Settings from './Settings'

interface NavigationProps {
  onGoToToday: () => void
  currentMonth: number
  onMonthChange: (month: number) => void
}

export default function Navigation({ onGoToToday, currentMonth, onMonthChange }: NavigationProps) {
  const [showMonthSelector, setShowMonthSelector] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    setStreak(calculateStreak())
  }, [currentMonth])

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <button
              onClick={onGoToToday}
              className="flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium text-gray-600 active:scale-95 transition-colors"
            >
              <IoCalendar className="w-5 h-5" />
              <span>Today</span>
            </button>
            
            <button
              onClick={() => setShowMonthSelector(!showMonthSelector)}
              className="flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium text-gray-600 active:scale-95 transition-colors"
            >
              <IoCalendarOutline className="w-5 h-5" />
              <span>Month</span>
            </button>
            
            <button
              onClick={() => {
                setStreak(calculateStreak())
                setShowSummary(true)
              }}
              className="flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium text-gray-600 active:scale-95 transition-colors"
            >
              <IoStatsChart className="w-5 h-5" />
              <span>Summary</span>
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className="flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium text-gray-600 active:scale-95 transition-colors"
            >
              <IoSettings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
          
          {streak > 0 && (
            <div className="text-center mt-2 text-xs text-gray-500">
              Current consistency run: {streak} days
            </div>
          )}
        </div>
      </nav>

      {showMonthSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Select Month</h3>
            <div className="grid grid-cols-3 gap-2">
              {MONTHS.map((month, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onMonthChange(index + 1)
                    setShowMonthSelector(false)
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors active:scale-95 ${
                    currentMonth === index + 1
                      ? 'bg-primary text-white'
                      : 'bg-secondary text-gray-700 hover:bg-primary/20'
                  }`}
                >
                  {month.slice(0, 3)}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowMonthSelector(false)}
              className="mt-4 w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium active:scale-95 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showSummary && (
        <MonthlySummary
          currentMonth={currentMonth}
          onClose={() => setShowSummary(false)}
        />
      )}

      {showSettings && (
        <Settings onClose={() => setShowSettings(false)} />
      )}
    </>
  )
}

