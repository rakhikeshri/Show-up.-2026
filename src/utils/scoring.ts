export type ScoreLabel = 'perfect' | 'almost_there' | 'great_progress' | 'keep_going' | 'you_got_this' | 'start_working'

export function calculateScore(completed: number, total: number): {
  score: number
  label: ScoreLabel
} {
  if (total === 0) {
    return { score: 0, label: 'start_working' }
  }
  
  const percentage = (completed / total) * 100
  
  if (percentage === 100) return { score: 100, label: 'perfect' }
  if (percentage >= 80) return { score: percentage, label: 'almost_there' }
  if (percentage >= 60) return { score: percentage, label: 'great_progress' }
  if (percentage >= 40) return { score: percentage, label: 'keep_going' }
  if (percentage >= 20) return { score: percentage, label: 'you_got_this' }
  return { score: percentage, label: 'start_working' }
}

export function getStatusMessage(label: ScoreLabel): string {
  switch (label) {
    case 'perfect':
      return '🎉 Perfect! You did it all!'
    case 'almost_there':
      return '✨ Almost there! Finish strong!'
    case 'great_progress':
      return '💪 Great progress! Keep it up!'
    case 'keep_going':
      return '🔥 Keep going! You can do this!'
    case 'you_got_this':
      return '💫 You got this! Every step counts!'
    case 'start_working':
      return 'Start working'
    default:
      return ''
  }
}

export function getColorForScore(score: number | null): string {
  if (score === null) return 'neutral'
  if (score >= 80) return 'good'
  if (score >= 60) return 'okay'
  return 'bad'
}

