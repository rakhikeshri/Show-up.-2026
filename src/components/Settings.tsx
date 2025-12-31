'use client'

import { generatePDF } from '@/utils/pdfExport'

interface SettingsProps {
  onClose: () => void
}

export default function Settings({ onClose }: SettingsProps) {

  const handleExport = async () => {
    await generatePDF()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Settings</h3>
        
        <div className="space-y-4">
          <button
            onClick={handleExport}
            className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium active:scale-95 transition-colors"
          >
            Export 2026 Data
          </button>
          
          <p className="text-xs text-gray-500 text-center">
            Your data is stored locally on this device.
          </p>
        </div>
        
        <button
          onClick={onClose}
          className="mt-4 w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium active:scale-95 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  )
}

