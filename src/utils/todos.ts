const GENERIC_TODOS_KEY = 'consistency-generic-todos'
const GENERIC_TODOS_COMPLETED_PREFIX = 'consistency-generic-completed-'
const EXTRA_TODOS_PREFIX = 'consistency-extra-todos-'

export interface Todo {
  id: string
  text: string
  completed: boolean
}

export interface GenericTodoText {
  id: string
  text: string
}

// Get generic todo texts (persisted across all days)
export function getGenericTodoTexts(): GenericTodoText[] {
  if (typeof window === 'undefined') return []
  
  const data = localStorage.getItem(GENERIC_TODOS_KEY)
  if (!data) return []
  
  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveGenericTodoTexts(texts: GenericTodoText[]): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(GENERIC_TODOS_KEY, JSON.stringify(texts))
}

// Get completed state for generic todos for a specific date
export function getGenericTodosCompleted(date: string): { [id: string]: boolean } {
  if (typeof window === 'undefined') return {}
  
  const key = `${GENERIC_TODOS_COMPLETED_PREFIX}${date}`
  const data = localStorage.getItem(key)
  if (!data) return {}
  
  try {
    return JSON.parse(data)
  } catch {
    return {}
  }
}

export function saveGenericTodosCompleted(date: string, completed: { [id: string]: boolean }): void {
  if (typeof window === 'undefined') return
  
  const key = `${GENERIC_TODOS_COMPLETED_PREFIX}${date}`
  localStorage.setItem(key, JSON.stringify(completed))
}

// Check if user has completed setup (has generic todos)
export function hasCompletedSetup(): boolean {
  const texts = getGenericTodoTexts()
  return texts.length > 0
}


export function getExtraTodos(date: string): Todo[] {
  if (typeof window === 'undefined') return []
  
  const key = `${EXTRA_TODOS_PREFIX}${date}`
  const data = localStorage.getItem(key)
  if (!data) return []
  
  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveExtraTodos(date: string, todos: Todo[]): void {
  if (typeof window === 'undefined') return
  
  const key = `${EXTRA_TODOS_PREFIX}${date}`
  localStorage.setItem(key, JSON.stringify(todos))
}

