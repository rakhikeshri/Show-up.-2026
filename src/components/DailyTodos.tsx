'use client'

import { useState, useEffect, useRef } from 'react'
import { IoTime } from 'react-icons/io5'
import { formatDate, isToday, isPastDate } from '@/utils/dateUtils'
import { getDayData, saveDayData } from '@/utils/storage'
import { calculateScore, getStatusMessage } from '@/utils/scoring'
import { 
  getGenericTodoTexts, 
  saveGenericTodoTexts, 
  getGenericTodosCompleted, 
  saveGenericTodosCompleted,
  getExtraTodos, 
  saveExtraTodos,
  type GenericTodoText
} from '@/utils/todos'

interface DailyTodosProps {
  date: string
  onUpdate: () => void
}

interface Todo {
  id: string
  text: string
  completed: boolean
}

const DEFAULT_GENERIC_TODOS = [
  'Daily Todo 1',
  'Daily Todo 2',
  'Daily Todo 3',
  'Daily Todo 4',
  'Daily Todo 5',
]

export default function DailyTodos({ date, onUpdate }: DailyTodosProps) {
  const [genericTodos, setGenericTodos] = useState<Todo[]>([])
  const [extraTodos, setExtraTodos] = useState<Todo[]>([])
  const [newTodoText, setNewTodoText] = useState('')
  const [newGenericTodoText, setNewGenericTodoText] = useState('')
  const [showAddGeneric, setShowAddGeneric] = useState(false)
  const [editModal, setEditModal] = useState<{
    type: 'daily' | 'extra'
    todo: Todo | null
  } | null>(null)
  
  const isTodayDate = isToday(date)
  const isPast = isPastDate(date)
  const canEdit = !isPast
  const canCheck = isTodayDate

  useEffect(() => {
    loadTodos()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date])

  const loadTodos = () => {
    // Load generic todo texts (persisted across days)
    let savedTexts = getGenericTodoTexts()
    if (savedTexts.length === 0) {
      // Initialize with 5 default placeholder todos
      savedTexts = DEFAULT_GENERIC_TODOS.map((text, index) => ({
        id: `generic-${index}`,
        text,
      }))
      saveGenericTodoTexts(savedTexts)
    }

    // Load completed state for this specific date
    const completed = getGenericTodosCompleted(date)
    
    // Combine texts with completed state for this date
    const todosWithState = savedTexts.map(text => ({
      id: text.id,
      text: text.text,
      completed: completed[text.id] || false,
    }))
    
    setGenericTodos(todosWithState)

    // Load extra todos for this specific date
    const savedExtra = getExtraTodos(date)
    setExtraTodos(savedExtra)
  }

  const updateScore = (updatedGeneric?: Todo[], updatedExtra?: Todo[]) => {
    const currentGeneric = updatedGeneric ?? genericTodos
    const currentExtra = updatedExtra ?? extraTodos
    const allTodos = [...currentGeneric, ...currentExtra]
    const completed = allTodos.filter(t => t.completed).length
    const total = allTodos.length

    const { score, label } = calculateScore(completed, total)
    saveDayData(date, { completed, total, score, label })
    onUpdate()
  }

  const toggleGenericTodo = (id: string) => {
    if (!canCheck) return
    
    const updated = genericTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    setGenericTodos(updated)
    
    const completed: { [id: string]: boolean } = {}
    updated.forEach(todo => {
      completed[todo.id] = todo.completed
    })
    saveGenericTodosCompleted(date, completed)
    
    updateScore(updated, extraTodos)
  }

  const editGenericTodo = (id: string, text: string) => {
    if (!canEdit) return
    
    const savedTexts = getGenericTodoTexts()
    const updatedTexts = savedTexts.map(t =>
      t.id === id ? { ...t, text } : t
    )
    saveGenericTodoTexts(updatedTexts)
    
    const updated = genericTodos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    )
    setGenericTodos(updated)
  }

  const addGenericTodo = () => {
    if (!canEdit || !newGenericTodoText.trim()) return

    const savedTexts = getGenericTodoTexts()
    const newTodo: GenericTodoText = {
      id: `generic-${Date.now()}`,
      text: newGenericTodoText.trim(),
    }
    
    const updatedTexts = [...savedTexts, newTodo]
    saveGenericTodoTexts(updatedTexts)
    
    const updated = [...genericTodos, { ...newTodo, completed: false }]
    setGenericTodos(updated)
    
    setNewGenericTodoText('')
    setShowAddGeneric(false)
    updateScore(updated, extraTodos)
  }

  const deleteGenericTodo = (id: string) => {
    if (!canEdit) return
    
    const savedTexts = getGenericTodoTexts()
    const updatedTexts = savedTexts.filter(t => t.id !== id)
    saveGenericTodoTexts(updatedTexts)
    
    const updated = genericTodos.filter(todo => todo.id !== id)
    setGenericTodos(updated)
    
    setEditModal(null)
    updateScore(updated, extraTodos)
  }

  const updateGenericTodo = (id: string, newText: string) => {
    if (!canEdit || !newText.trim()) return
    
    const savedTexts = getGenericTodoTexts()
    const updatedTexts = savedTexts.map(t =>
      t.id === id ? { ...t, text: newText.trim() } : t
    )
    saveGenericTodoTexts(updatedTexts)
    
    const updated = genericTodos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    )
    setGenericTodos(updated)
    
    setEditModal(null)
  }

  const updateExtraTodo = (id: string, newText: string) => {
    if (!canEdit || !newText.trim()) return
    
    const updated = extraTodos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    )
    setExtraTodos(updated)
    saveExtraTodos(date, updated)
    
    setEditModal(null)
  }

  const deleteExtraTodo = (id: string) => {
    if (!canEdit) return
    
    const updated = extraTodos.filter(todo => todo.id !== id)
    setExtraTodos(updated)
    saveExtraTodos(date, updated)
    
    setEditModal(null)
    updateScore(genericTodos, updated)
  }

  const toggleExtraTodo = (id: string) => {
    if (!canCheck) return
    
    const updated = extraTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    setExtraTodos(updated)
    saveExtraTodos(date, updated)
    updateScore(genericTodos, updated)
  }

  const addExtraTodo = () => {
    if (!canEdit || !newTodoText.trim()) return

    const newTodo: Todo = {
      id: `extra-${Date.now()}`,
      text: newTodoText.trim(),
      completed: false,
    }

    const updated = [...extraTodos, newTodo]
    setExtraTodos(updated)
    saveExtraTodos(date, updated)
    setNewTodoText('')
    updateScore(genericTodos, updated)
  }


  const allTodos = [...genericTodos, ...extraTodos]
  const completedCount = allTodos.filter(t => t.completed).length
  const totalCount = allTodos.length
  const currentScore = totalCount > 0 ? calculateScore(completedCount, totalCount) : null
  const dayData = getDayData(date)

  return (
    <div className="bg-secondary rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{formatDate(date)}</h3>
        {isPast && (
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Read-only</span>
        )}
      </div>
      
      {totalCount > 0 && (
        <div className="mb-4">
          {completedCount === 0 ? (
            <div className="flex items-center gap-2 text-primary font-medium">
              <IoTime className="w-4 h-4 animate-tick" />
              <span>Start working</span>
            </div>
          ) : currentScore && currentScore.label === 'perfect' ? (
            <div className="text-lg font-bold text-primary">
              {getStatusMessage(currentScore.label)}
            </div>
          ) : currentScore ? (
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-primary">
                {getStatusMessage(currentScore.label)}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">{completedCount}/{totalCount}</span> completed
              </div>
            </div>
          ) : null}
        </div>
      )}

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-gray-700">Daily Todos</h4>
          {canEdit && (
            <button
              onClick={() => setShowAddGeneric(!showAddGeneric)}
              className="text-xs text-primary hover:text-primary/80 font-medium active:scale-95 transition-colors"
            >
              {showAddGeneric ? 'Cancel' : 'manage daily todo'}
            </button>
          )}
        </div>
        
        {showAddGeneric && (
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newGenericTodoText}
              onChange={(e) => setNewGenericTodoText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addGenericTodo()}
              placeholder="New daily todo (for all days)..."
              className="flex-1 px-3 py-2 h-10 border border-gray-200 bg-white text-gray-900 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-secondary transition-colors"
              autoFocus
            />
            <button
              onClick={addGenericTodo}
              className="px-5 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-xs font-medium active:scale-95 transition-colors"
            >
              Add
            </button>
          </div>
        )}
        
        {genericTodos.map(todo => (
          <GenericTodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleGenericTodo}
            onDoubleClick={() => canEdit && setEditModal({ type: 'daily', todo })}
            canCheck={canCheck}
            canEdit={canEdit}
          />
        ))}
      </div>

      {extraTodos.length > 0 && (
        <div className="space-y-3 mb-4">
          <h4 className="text-sm font-medium text-gray-700">Extra Todos</h4>
          {extraTodos.map(todo => (
            <ExtraTodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleExtraTodo}
              onDoubleClick={() => canEdit && setEditModal({ type: 'extra', todo })}
              canCheck={canCheck}
              canEdit={canEdit}
            />
          ))}
        </div>
      )}

      {canEdit && (
        <div className="border-t border-gray-200 pt-4 mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Have extra work {isTodayDate ? 'for today' : 'for this day'}?</h4>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addExtraTodo()}
              placeholder={isTodayDate ? "Add extra todo for today..." : "Add extra todo for this day..."}
              className="flex-1 px-3 py-2 h-10 border border-gray-200 bg-white text-gray-900 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-secondary transition-colors"
            />
            <button
              onClick={addExtraTodo}
              className="px-5 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-xs font-medium active:scale-95 transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}

      {/* Edit/Delete Modal */}
      {editModal && editModal.todo && (
        <TodoEditModal
          type={editModal.type}
          todo={editModal.todo}
          onUpdate={editModal.type === 'daily' 
            ? (id, text) => updateGenericTodo(id, text)
            : (id, text) => updateExtraTodo(id, text)
          }
          onDelete={editModal.type === 'daily'
            ? (id) => deleteGenericTodo(id)
            : (id) => deleteExtraTodo(id)
          }
          onClose={() => setEditModal(null)}
        />
      )}
    </div>
  )
}

function GenericTodoItem({ todo, onToggle, onDoubleClick, canCheck = false, canEdit = false }: {
  todo: Todo
  onToggle: (id: string) => void
  onDoubleClick: () => void
  canCheck?: boolean
  canEdit?: boolean
}) {
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleClick = (e: React.MouseEvent) => {
    if (!canCheck) return
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
      clickTimeoutRef.current = null
      return
    }
    
    clickTimeoutRef.current = setTimeout(() => {
      onToggle(todo.id)
      clickTimeoutRef.current = null
    }, 200)
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!canEdit) return
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
      clickTimeoutRef.current = null
    }
    onDoubleClick()
  }

  return (
    <div 
      className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${!canEdit && !canCheck ? 'opacity-75' : canEdit ? 'hover:bg-gray-50 cursor-pointer' : ''}`}
      onClick={canCheck ? handleClick : undefined}
      onDoubleClick={canEdit ? handleDoubleClick : undefined}
    >
      <button
        type="button"
        onClick={(e) => {
          if (!canCheck) return
          e.stopPropagation()
          onToggle(todo.id)
        }}
        disabled={!canCheck}
        className={`
          relative w-5 h-5 rounded-md border-2 flex items-center justify-center
          transition-all duration-200 ease-out
          ${todo.completed 
            ? 'bg-primary border-primary shadow-md shadow-primary/30 animate-check-pulse' 
            : 'bg-white border-gray-300 hover:scale-110 hover:border-primary/50'
          }
          ${!canCheck ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
        `}
        aria-checked={todo.completed}
        role="checkbox"
      >
        {todo.completed && (
          <svg
            className="w-3.5 h-3.5 animate-check-bounce"
            fill="none"
            stroke="white"
            strokeWidth="3"
            viewBox="0 0 24 24"
            style={{
              strokeDasharray: 22,
              strokeDashoffset: 0,
            }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
              className="animate-draw-check"
            />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-sm transition-all duration-200 ${todo.completed ? 'text-gray-600' : 'text-gray-700'} ${!canEdit && !canCheck ? 'opacity-75' : ''}`}
      >
        {todo.text}
      </span>
      {canEdit && (
        <span className="text-xs text-gray-400">Double-click to edit</span>
      )}
    </div>
  )
}

function ExtraTodoItem({ todo, onToggle, onDoubleClick, canCheck = false, canEdit = false }: {
  todo: Todo
  onToggle: (id: string) => void
  onDoubleClick: () => void
  canCheck?: boolean
  canEdit?: boolean
}) {
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleClick = (e: React.MouseEvent) => {
    if (!canCheck) return
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
      clickTimeoutRef.current = null
      return
    }
    
    clickTimeoutRef.current = setTimeout(() => {
      onToggle(todo.id)
      clickTimeoutRef.current = null
    }, 200)
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!canEdit) return
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
      clickTimeoutRef.current = null
    }
    onDoubleClick()
  }

  return (
    <div 
      className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${!canEdit && !canCheck ? 'opacity-75' : canEdit ? 'hover:bg-gray-50 cursor-pointer' : ''}`}
      onClick={canCheck ? handleClick : undefined}
      onDoubleClick={canEdit ? handleDoubleClick : undefined}
    >
      <button
        type="button"
        onClick={(e) => {
          if (!canCheck) return
          e.stopPropagation()
          onToggle(todo.id)
        }}
        disabled={!canCheck}
        className={`
          relative w-5 h-5 rounded-md border-2 flex items-center justify-center
          transition-all duration-200 ease-out
          ${todo.completed 
            ? 'bg-primary border-primary shadow-md shadow-primary/30 animate-check-pulse' 
            : 'bg-white border-gray-300 hover:scale-110 hover:border-primary/50'
          }
          ${!canCheck ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
        `}
        aria-checked={todo.completed}
        role="checkbox"
      >
        {todo.completed && (
          <svg
            className="w-3.5 h-3.5 animate-check-bounce"
            fill="none"
            stroke="white"
            strokeWidth="3"
            viewBox="0 0 24 24"
            style={{
              strokeDasharray: 22,
              strokeDashoffset: 0,
            }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
              className="animate-draw-check"
            />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-sm transition-all duration-200 ${todo.completed ? 'text-gray-600' : 'text-gray-700'} ${!canEdit && !canCheck ? 'opacity-75' : ''}`}
      >
        {todo.text}
      </span>
      {canEdit && (
        <span className="text-xs text-gray-400">Double-click to edit</span>
      )}
    </div>
  )
}

function TodoEditModal({ 
  type, 
  todo, 
  onUpdate, 
  onDelete, 
  onClose 
}: {
  type: 'daily' | 'extra'
  todo: Todo
  onUpdate: (id: string, text: string) => void
  onDelete: (id: string) => void
  onClose: () => void
}) {
  const [editText, setEditText] = useState(todo.text)

  const handleUpdate = () => {
    if (editText.trim() && editText.trim() !== todo.text) {
      onUpdate(todo.id, editText.trim())
    } else {
      onClose()
    }
  }

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete this ${type === 'daily' ? 'daily' : 'extra'} todo?`)) {
      onDelete(todo.id)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">
          {type === 'daily' ? 'Edit Daily Todo' : 'Edit Extra Todo'}
        </h3>
        
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleUpdate()}
          className="w-full px-3 py-2 border border-gray-200 bg-white text-gray-900 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-secondary mb-4 transition-colors"
          autoFocus
        />
        
        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
          >
            Update
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
          >
            Delete
          </button>
        </div>
        
        <button
          onClick={onClose}
          className="mt-2 w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium active:scale-95 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

