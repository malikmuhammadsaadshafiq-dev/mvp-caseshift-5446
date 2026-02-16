'use client'

import { useState } from 'react'
import { CaseType } from '@/lib/utils'
import { ArrowRight, Copy } from 'lucide-react'

interface CaseConverterProps {
  onConvert: (original: string, converted: string, caseType: CaseType) => void
  onCopy: (text: string) => void
}

const CASE_TYPES: { value: CaseType; label: string }[] = [
  { value: 'camelCase', label: 'camelCase' },
  { value: 'snake_case', label: 'snake_case' },
  { value: 'PascalCase', label: 'PascalCase' },
  { value: 'kebab-case', label: 'kebab-case' },
  { value: 'SCREAMING_SNAKE_CASE', label: 'SCREAMING_SNAKE_CASE' },
  { value: 'Train-Case', label: 'Train-Case' },
]

export function CaseConverter({ onConvert, onCopy }: CaseConverterProps) {
  const [inputText, setInputText] = useState('')
  const [selectedCase, setSelectedCase] = useState<CaseType>('snake_case')
  const [preserveFormatting, setPreserveFormatting] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState('')

  const handleConvert = () => {
    if (!inputText.trim()) {
      setError('Please enter some text to convert')
      setResult('')
      return
    }
    
    setError('')
    const words = inputText
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[-_]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 0)
      .map(word => word.toLowerCase())
    
    let converted = ''
    switch (selectedCase) {
      case 'camelCase':
        converted = words.map((word, i) => i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)).join('')
        break
      case 'snake_case':
        converted = words.join('_')
        break
      case 'PascalCase':
        converted = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('')
        break
      case 'kebab-case':
        converted = words.join('-')
        break
      case 'SCREAMING_SNAKE_CASE':
        converted = words.join('_').toUpperCase()
        break
      case 'Train-Case':
        converted = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('-')
        break
    }
    
    setResult(converted)
    onConvert(inputText, converted, selectedCase)
    navigator.clipboard.writeText(converted)
    onCopy(converted)
  }

  const handleClear = () => {
    setInputText('')
    setResult('')
    setError('')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
        <div className="mb-4">
          <label className="block text-sm font-bold uppercase tracking-wider text-black mb-2">
            Enter text to convert
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g., fetchUserData or user_profile_data"
            className="w-full h-32 p-4 bg-[#FFFEF0] border-4 border-black rounded-lg font-mono text-black placeholder:text-gray-400 focus:outline-none focus:border-[#FF6B6B] transition-colors resize-none"
          />
          {error && (
            <p className="mt-2 text-sm text-[#e5484d] font-medium flex items-center gap-1">
              <span className="inline-block w-1 h-1 rounded-full bg-[#e5484d]" />
              {error}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold uppercase tracking-wider text-black mb-3">
            Select target case
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CASE_TYPES.map((caseType) => (
              <button
                key={caseType.value}
                onClick={() => setSelectedCase(caseType.value)}
                className={`p-3 border-4 border-black rounded-lg font-mono text-sm transition-all ${
                  selectedCase === caseType.value
                    ? 'bg-[#FF6B6B] text-black shadow-[4px_4px_0_0_#000] translate-x-0.5 -translate-y-0.5'
                    : 'bg-white text-black hover:bg-gray-50'
                }`}
              >
                {caseType.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <input
            type="checkbox"
            id="preserve"
            checked={preserveFormatting}
            onChange={(e) => setPreserveFormatting(e.target.checked)}
            className="w-5 h-5 border-4 border-black rounded accent-[#FF6B6B]"
          />
          <label htmlFor="preserve" className="text-sm font-medium text-black cursor-pointer">
            Preserve formatting (multi-line)
          </label>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleConvert}
            className="flex-1 bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3 rounded-lg flex items-center justify-center gap-2 text-black"
          >
            Convert
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleClear}
            className="px-6 py-3 border-4 border-black rounded-lg font-bold uppercase text-black hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-bold uppercase tracking-wider text-black">
              Result
            </label>
            <button
              onClick={() => onCopy(result)}
              className="flex items-center gap-2 px-4 py-2 bg-[#30a46c] text-black border-4 border-black rounded-lg font-bold uppercase text-sm shadow-[4px_4px_0_0_#000] hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
            >
              <Copy className="w-4 h-4" />
              Copy
            </button>
          </div>
          <div className="p-4 bg-[#FFFEF0] border-4 border-black rounded-lg font-mono text-black break-all">
            {result}
          </div>
        </div>
      )}
    </div>
  )
}