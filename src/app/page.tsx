'use client'

import { useEffect, useState } from 'react'
import Calendar from '@/components/Calendar'
import DailyTodos from '@/components/DailyTodos'
import Navigation from '@/components/Navigation'
import Onboarding from '@/components/Onboarding'
import SetupTodos from '@/components/SetupTodos'
import { getCurrentMonth, getTodayDate } from '@/utils/dateUtils'
import { hasSeenOnboarding } from '@/utils/storage'
import { hasCompletedSetup } from '@/utils/todos'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(1)
  const [selectedDate, setSelectedDate] = useState('2026-01-01')
  const [showSetup, setShowSetup] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    setMounted(true)
    setCurrentMonth(getCurrentMonth())
    setSelectedDate(getTodayDate())
    
    if (!hasCompletedSetup()) {
      setShowSetup(true)
    } else if (!hasSeenOnboarding()) {
      setShowOnboarding(true)
    }
  }, [])

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
  }

  const handleMonthChange = (month: number) => {
    setCurrentMonth(month)
  }

  const handleGoToToday = () => {
    const today = getTodayDate()
    setSelectedDate(today)
    setCurrentMonth(getCurrentMonth())
  }

  const handleUpdate = () => {
    setRefreshKey(prev => prev + 1)
  }

  const handleSetupComplete = () => {
    setShowSetup(false)
    if (!hasSeenOnboarding()) {
      setShowOnboarding(true)
    }
  }

  if (!mounted) {
    return (
      <main className="min-h-screen pb-20 bg-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">
              Show Up Everyday - 2026 ❤️
            </h1>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pb-20 bg-white">
      {showSetup && (
        <SetupTodos onComplete={handleSetupComplete} />
      )}
      
      {showOnboarding && !showSetup && (
        <Onboarding onDismiss={() => setShowOnboarding(false)} />
      )}
      
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">
            Show Up Everyday - 2026 ❤️
          </h1>
        </div>
        
        <DailyTodos
          date={selectedDate}
          onUpdate={handleUpdate}
        />
        
        <div className="mt-6">
          <Calendar
          key={refreshKey}
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          onDateSelect={handleDateSelect}
          onMonthChange={handleMonthChange}
          />
        </div>
      </div>
      
      <Navigation
        onGoToToday={handleGoToToday}
        currentMonth={currentMonth}
        onMonthChange={handleMonthChange}
      />
    </main>
  )
}

