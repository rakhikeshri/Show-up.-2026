'use client'

import { useState } from 'react'
import { saveGenericTodoTexts, type GenericTodoText } from '@/utils/todos'

interface SetupTodosProps {
  onComplete: () => void
}

const DEFAULT_TODOS = [
  'Morning routine',
  'Exercise or movement',
  'Healthy meals',
  'Learning time',
  'Evening reflection',
]

export default function SetupTodos({ onComplete }: SetupTodosProps) {
  const [todos, setTodos] = useState<GenericTodoText[]>(
    DEFAULT_TODOS.map((text, index) => ({
      id: `generic-${index}`,
      text,
    }))
  )

  const addTodo = () => {
    const newTodo: GenericTodoText = {
      id: `generic-${Date.now()}`,
      text: '',
    }
    setTodos([...todos, newTodo])
  }

  const updateTodo = (id: string, text: string) => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, text } : todo)))
  }

  const removeTodo = (id: string) => {
    if (todos.length <= 1) return // Keep at least one todo
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleSave = () => {
    // Filter out empty todos
    const validTodos = todos.filter(todo => todo.text.trim().length > 0)
    if (validTodos.length === 0) {
      // If all removed, use defaults
      const defaults = DEFAULT_TODOS.map((text, index) => ({
        id: `generic-${index}`,
        text,
      }))
      saveGenericTodoTexts(defaults)
    } else {
      saveGenericTodoTexts(validTodos)
    }
    onComplete()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full max-h-[80vh] overflow-y-auto shadow-lg">
        <h3 className="text-lg font-semibold mb-2 text-center text-gray-900">
          Set Up Your Daily Todos
        </h3>
        <p className="text-sm text-gray-600 mb-6 text-center">
          These todos will appear every day. You can edit them later.
        </p>
        
        <div className="space-y-3 mb-4">
          {todos.map((todo, index) => (
            <div key={todo.id} className="flex items-center gap-2">
              <span className="text-sm text-gray-500 w-6">{index + 1}.</span>
              <input
                type="text"
                value={todo.text}
                onChange={(e) => updateTodo(todo.id, e.target.value)}
                placeholder={`Todo ${index + 1}`}
                className="flex-1 px-3 py-2 border border-gray-200 bg-white text-gray-900 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-secondary transition-colors"
              />
              {todos.length > 1 && (
                <button
                  onClick={() => removeTodo(todo.id)}
                  className="text-red-500 hover:text-red-600 text-lg px-2 py-1 active:scale-95 transition-colors"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={addTodo}
          className="w-full mb-4 px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-md text-sm font-medium hover:border-primary hover:text-primary active:scale-95 transition-colors"
        >
          + Add Todo
        </button>
        
        <button
          onClick={handleSave}
          className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
        >
          Save & Continue
        </button>
      </div>
    </div>
  )
}

