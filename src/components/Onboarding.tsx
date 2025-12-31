'use client'

import { markOnboardingSeen } from '@/utils/storage'

interface OnboardingProps {
  onDismiss: () => void
}

export default function Onboarding({ onDismiss }: OnboardingProps) {
  const handleDismiss = () => {
    markOnboardingSeen()
    onDismiss()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-center text-gray-900">
          Welcome to Show Up Everyday
        </h3>
        
        <div className="space-y-3 text-sm text-gray-700 mb-6">
          <p>
            This app is about consistency, not perfection.
          </p>
          <p>
            Show up honestly. Reflect daily. Come back tomorrow.
          </p>
        </div>
        
        <button
          onClick={handleDismiss}
          className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  )
}

