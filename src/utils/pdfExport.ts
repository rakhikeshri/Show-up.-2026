import { getStorageData } from './storage'
import { getColorForScore } from './scoring'
import { getTodayDate, getCurrentYear, MONTHS } from './dateUtils'

interface YearStats {
  consistentDays: number
  daysWithNoData: number
  totalDays: number
  greenDays: number
  yellowDays: number
  redDays: number
  averageScore: number
  currentStreak: number
}

export function calculateYearStats(): YearStats {
  const data = getStorageData()
  const today = getTodayDate()
  const [currentYear, currentMonth, currentDay] = today.split('-').map(Number)
  const todayDate = new Date(currentYear, currentMonth - 1, currentDay)
  
  let consistentDays = 0
  let daysWithNoData = 0
  let greenDays = 0
  let yellowDays = 0
  let redDays = 0
  let totalScore = 0
  let trackedDays = 0
  
  const startDate = new Date(2026, 0, 1)
  const endDate = todayDate > new Date(2026, 11, 31) 
    ? new Date(2026, 11, 31)
    : todayDate
  
  const currentDate = new Date(startDate)
  let totalDays = 0
  
  while (currentDate <= endDate) {
    totalDays++
    const year = currentDate.getFullYear()
    const month = String(currentDate.getMonth() + 1).padStart(2, '0')
    const day = String(currentDate.getDate()).padStart(2, '0')
    const dateKey = `${year}-${month}-${day}`
    
    const dayData = data[dateKey]
    if (dayData) {
      trackedDays++
      totalScore += dayData.score
      
      const color = getColorForScore(dayData.score)
      if (color === 'good') {
        greenDays++
        consistentDays++
      } else if (color === 'okay') {
        yellowDays++
        consistentDays++
      } else if (color === 'bad') {
        redDays++
      }
    } else {
      daysWithNoData++
    }
    
    currentDate.setDate(currentDate.getDate() + 1)
  }
  
  const averageScore = trackedDays > 0 ? Math.round(totalScore / trackedDays) : 0
  
  let streak = 0
  const streakDate = new Date(endDate)
  while (streakDate >= startDate) {
    const year = streakDate.getFullYear()
    const month = String(streakDate.getMonth() + 1).padStart(2, '0')
    const day = String(streakDate.getDate()).padStart(2, '0')
    const dateKey = `${year}-${month}-${day}`
    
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
    
    streakDate.setDate(streakDate.getDate() - 1)
  }
  
  return {
    consistentDays,
    daysWithNoData,
    totalDays,
    greenDays,
    yellowDays,
    redDays,
    averageScore,
    currentStreak: streak
  }
}

export async function generatePDF(): Promise<void> {
  if (typeof window === 'undefined') {
    console.error('PDF generation is only available in the browser')
    return
  }
  
  try {
    const jsPDFModule = await import('jspdf')
    const jsPDF = jsPDFModule.default || jsPDFModule
    const stats = calculateYearStats()
    const doc = new jsPDF()
    let pageCount = 1
    
    const drawLine = (y: number) => {
      doc.setDrawColor(200, 200, 200)
      doc.setLineWidth(0.5)
      doc.line(20, y, 190, y)
    }
    
    const drawBox = (x: number, y: number, width: number, height: number, color: number[]) => {
      doc.setFillColor(color[0], color[1], color[2])
      doc.setDrawColor(color[0], color[1], color[2])
      doc.roundedRect(x, y, width, height, 3, 3, 'FD')
    }
    
    const addPage = () => {
      doc.addPage()
      pageCount++
    }
    
    doc.setFillColor(64, 160, 64)
    doc.rect(0, 0, 210, 40, 'F')
    
    doc.setFontSize(28)
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.text('Show Up Everyday - 2026 ❤️', 105, 25, { align: 'center' })
    
    doc.setFontSize(10)
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'normal')
    const exportDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    doc.text(`Generated on: ${exportDate}`, 105, 35, { align: 'center' })
    
    let yPos = 55
    
    doc.setFontSize(18)
    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.text('Key Metrics', 20, yPos)
    
    yPos += 10
    drawLine(yPos)
    yPos += 8
    
    const consistencyRate = stats.totalDays > 0 
      ? Math.round((stats.consistentDays / stats.totalDays) * 100) 
      : 0
    
    drawBox(20, yPos, 85, 30, [34, 197, 94])
    doc.setFontSize(11)
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'normal')
    doc.text('Consistent Days', 25, yPos + 8)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text(stats.consistentDays.toString(), 25, yPos + 20)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(`${consistencyRate}% of total`, 25, yPos + 26)
    
    drawBox(110, yPos, 85, 30, [239, 68, 68])
    doc.setFontSize(11)
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'normal')
    doc.text('Days Not Tracked', 115, yPos + 8)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text(stats.daysWithNoData.toString(), 115, yPos + 20)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const noDataRate = stats.totalDays > 0 
      ? Math.round((stats.daysWithNoData / stats.totalDays) * 100) 
      : 0
    doc.text(`${noDataRate}% of total`, 115, yPos + 26)
    
    yPos += 40
    
    doc.setFontSize(12)
    doc.setTextColor(100, 100, 100)
    doc.setFont('helvetica', 'normal')
    doc.text(`Total Days: ${stats.totalDays}`, 20, yPos)
    doc.text(`Average Score: ${stats.averageScore}%`, 120, yPos)
    
    if (stats.currentStreak > 0) {
      yPos += 8
      doc.setFontSize(12)
      doc.setTextColor(64, 160, 64)
      doc.setFont('helvetica', 'bold')
      doc.text(`Current Streak: ${stats.currentStreak} days`, 20, yPos)
    }
    
    yPos += 15
    drawLine(yPos)
    yPos += 10
    
    doc.setFontSize(18)
    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.text('Performance Breakdown', 20, yPos)
    
    yPos += 10
    drawLine(yPos)
    yPos += 8
    
    const breakdownItems = [
      { label: 'Good Days', value: stats.greenDays, color: [34, 197, 94] },
      { label: 'Okay Days', value: stats.yellowDays, color: [234, 179, 8] },
      { label: 'Bad Days', value: stats.redDays, color: [239, 68, 68] }
    ]
    
    breakdownItems.forEach((item, index) => {
      const boxY = yPos + (index * 20)
      drawBox(20, boxY, 170, 18, [item.color[0], item.color[1], item.color[2]])
      
      doc.setFontSize(11)
      doc.setTextColor(255, 255, 255)
      doc.setFont('helvetica', 'normal')
      doc.text(item.label, 25, boxY + 7)
      
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text(item.value.toString(), 180, boxY + 7, { align: 'right' })
    })
    
    yPos += 70
    drawLine(yPos)
    yPos += 10
    
    doc.setFontSize(18)
    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.text('Summary', 20, yPos)
    
    yPos += 10
    drawLine(yPos)
    yPos += 8
    
    doc.setFontSize(11)
    doc.setTextColor(60, 60, 60)
    doc.setFont('helvetica', 'normal')
    
    const summaryLines = [
      `You have been consistent for ${stats.consistentDays} out of ${stats.totalDays} days, achieving a ${consistencyRate}% consistency rate.`,
      '',
      stats.greenDays > 0 
        ? `• You achieved excellent performance (80%+) on ${stats.greenDays} ${stats.greenDays === 1 ? 'day' : 'days'}.`
        : '',
      stats.yellowDays > 0
        ? `• You had acceptable performance (60-79%) on ${stats.yellowDays} ${stats.yellowDays === 1 ? 'day' : 'days'}.`
        : '',
      stats.redDays > 0
        ? `• You had below-average performance (<60%) on ${stats.redDays} ${stats.redDays === 1 ? 'day' : 'days'}.`
        : '',
      stats.daysWithNoData > 0
        ? `• You did not track your progress on ${stats.daysWithNoData} ${stats.daysWithNoData === 1 ? 'day' : 'days'}.`
        : '',
      '',
      stats.averageScore > 0
        ? `Your average consistency score across all tracked days is ${stats.averageScore}%.`
        : '',
      stats.currentStreak > 0
        ? `You are currently maintaining a ${stats.currentStreak}-day consistency streak! Keep up the great work!`
        : ''
    ].filter(line => line !== '')
    
    const maxWidth = 170
    summaryLines.forEach(line => {
    if (yPos > 260) {
      addPage()
      yPos = 20
      doc.setFillColor(64, 160, 64)
        doc.rect(0, 0, 210, 15, 'F')
        doc.setFontSize(12)
        doc.setTextColor(255, 255, 255)
        doc.setFont('helvetica', 'bold')
        doc.text('Show Up Everyday - 2026 ❤️ - Summary (continued)', 105, 10, { align: 'center' })
        yPos = 25
      }
      const lines = doc.splitTextToSize(line, maxWidth)
      doc.text(lines, 20, yPos)
      yPos += lines.length * 6 + 3
    })
    
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      drawLine(280)
      doc.setFontSize(8)
      doc.setTextColor(150, 150, 150)
      doc.setFont('helvetica', 'normal')
      doc.text(
        `Page ${i} of ${pageCount} | Show Up Everyday - 2026 ❤️`,
        105,
        285,
        { align: 'center' }
    )
  }
  
    const fileName = `consistency-2026-report-${new Date().toISOString().split('T')[0]}.pdf`
    doc.save(fileName)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

