'use client'

import { useState } from 'react'
import { MONTHS, DAYS, getDaysInMonth, getFirstDayOfMonth, isToday, getTodayDate, getCurrentYear, isFutureDate } from '@/utils/dateUtils'
import { getDayData } from '@/utils/storage'
import { getColorForScore } from '@/utils/scoring'

interface CalendarProps {
  currentMonth: number
  selectedDate: string
  onDateSelect: (date: string) => void
  onMonthChange: (month: number) => void
}

export default function Calendar({ currentMonth, selectedDate, onDateSelect, onMonthChange }: CalendarProps) {
  const year = getCurrentYear()
  
  // Calculate using native Date for accuracy
  // This ensures we get the correct day of week for the first day of the month
  const firstDateOfMonth = new Date(year, currentMonth - 1, 1)
  const firstDay = firstDateOfMonth.getDay() // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  
  // Calculate days in month using: new Date(year, month, 0) gives last day of previous month
  // So new Date(year, month + 1, 0) gives last day of current month
  const lastDateOfMonth = new Date(year, currentMonth, 0)
  const daysInMonth = lastDateOfMonth.getDate()
  
  const today = getTodayDate()

  const handlePrevMonth = () => {
    if (currentMonth === 1) return
    onMonthChange(currentMonth - 1)
  }

  const handleNextMonth = () => {
    if (currentMonth === 12) return
    onMonthChange(currentMonth + 1)
  }

  const getDateKey = (day: number): string => {
    const monthStr = String(currentMonth).padStart(2, '0')
    const dayStr = String(day).padStart(2, '0')
    return `${year}-${monthStr}-${dayStr}`
  }

  const getDayColor = (day: number): string => {
    const dateKey = getDateKey(day)
    
    if (isFutureDate(dateKey)) {
      return 'bg-secondary'
    }
    
    const dayData = getDayData(dateKey)
    if (!dayData) return 'bg-secondary'
    
    const color = getColorForScore(dayData.score)
    switch (color) {
      case 'good':
        return 'bg-green-500'
      case 'okay':
        return 'bg-yellow-500'
      case 'bad':
        return 'bg-red-500'
      default:
        return 'bg-secondary'
    }
  }

  const days = []
  
  // Empty cells for days before month starts
  // firstDay is 0 (Sunday) to 6 (Saturday)
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />)
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = getDateKey(day)
    const isSelected = dateKey === selectedDate
    const isTodayDate = isToday(dateKey)
    const dayColor = getDayColor(day)
    
    // Determine base background and text colors
    let bgColor = dayColor
    let textColor = dayColor === 'bg-secondary' ? 'text-gray-600' : 'text-white'
    
    // Special styling for today
    if (isTodayDate) {
      if (dayColor === 'bg-secondary') {
        // Today but no data - highlight with primary background
        bgColor = 'bg-primary/20'
        textColor = 'text-primary font-bold'
      }
      // Today always gets a primary ring and shadow (whether it has data or not)
    }
    
    days.push(
      <button
        key={day}
        onClick={() => onDateSelect(dateKey)}
        className={`
          aspect-square rounded-lg text-sm font-medium
          transition-all duration-200
          ${bgColor}
          ${textColor}
          ${isSelected && !isTodayDate ? 'ring-2 ring-primary ring-offset-2' : ''}
          ${isTodayDate ? 'ring-2 ring-offset-2 ring-primary shadow-lg shadow-primary/50' : ''}
          hover:scale-105 active:scale-95
        `}
      >
        {day}
      </button>
    )
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          disabled={currentMonth === 1}
          className="px-3 py-1 rounded-lg bg-secondary border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
        >
          ←
        </button>
        <h2 className="text-lg font-semibold">
          {MONTHS[currentMonth - 1]} {year}
        </h2>
        <button
          onClick={handleNextMonth}
          disabled={currentMonth === 12}
          className="px-3 py-1 rounded-lg bg-secondary border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
        >
          →
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map(day => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
      
      <div className="flex items-center justify-center gap-4 mt-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-gray-600">Good</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-yellow-500" />
          <span className="text-gray-600">Okay</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-gray-600">Bad</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-secondary" />
          <span className="text-gray-600">Not filled</span>
        </div>
      </div>
    </div>
  )
}

