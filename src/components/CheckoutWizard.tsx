import React from 'react'

export default function CheckoutWizard({ step = 1 }: { step?: number }) {
  const steps = [
    { num: 1, label: 'Address', icon: '📍' },
    { num: 2, label: 'Review', icon: '👀' },
    { num: 3, label: 'Confirm', icon: '✓' }
  ]

  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((s, idx) => (
        <React.Fragment key={s.num}>
          <div className={`flex flex-col items-center gap-2 ${step >= s.num ? 'text-indigo-600' : 'text-gray-400'}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
              step === s.num 
                ? 'bg-indigo-600 text-white shadow-lg scale-110' 
                : step > s.num 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {step > s.num ? '✓' : s.icon}
            </div>
            <span className="text-sm font-semibold">{s.label}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`flex-1 h-1 mx-4 rounded transition-all ${
              step > s.num ? 'bg-green-600' : 'bg-gray-200'
            }`}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
