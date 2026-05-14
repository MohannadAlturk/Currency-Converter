'use client'

import { useEffect, useRef } from 'react'

interface ConverterInputProps {
  value: string    // raw numeric string, no commas (e.g. "1000000.5")
  onChange: (value: string) => void
  currency: string
}

function addSeparators(raw: string): string {
  if (!raw) return ''
  const [integer, decimal] = raw.split('.')
  const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return decimal !== undefined ? `${formatted}.${decimal}` : formatted
}

function removeSeparators(s: string): string {
  return s.replace(/,/g, '')
}

// Maps a cursor position in raw space (no commas) back to formatted space
function rawPosToFormattedPos(formatted: string, rawPos: number): number {
  if (rawPos === 0) return 0
  let rawCount = 0
  for (let i = 0; i < formatted.length; i++) {
    if (formatted[i] !== ',') rawCount++
    if (rawCount === rawPos) return i + 1
  }
  return formatted.length
}

export default function ConverterInput({ value, onChange, currency }: ConverterInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-focus whenever the base currency changes
  useEffect(() => {
    inputRef.current?.focus()
  }, [currency])

  const displayValue = addSeparators(value)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const rawNew = removeSeparators(input.value)

    // Only allow digits and at most one decimal point
    if (rawNew !== '' && !/^\d*\.?\d*$/.test(rawNew)) return

    // Translate cursor from formatted space → raw space (ignore commas)
    const cursorPos = input.selectionStart ?? input.value.length
    const commasBeforeCursor = (input.value.slice(0, cursorPos).match(/,/g) || []).length
    const rawCursorPos = cursorPos - commasBeforeCursor

    onChange(rawNew)

    // After React re-renders with the newly formatted value, restore cursor
    requestAnimationFrame(() => {
      if (!inputRef.current) return
      const newFormatted = addSeparators(rawNew)
      const newCursorPos = rawPosToFormattedPos(newFormatted, rawCursorPos)
      inputRef.current.setSelectionRange(newCursorPos, newCursorPos)
    })
  }

  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-gray-400 pointer-events-none select-none">
        {currency}
      </span>
      <input
        ref={inputRef}
        type="text"
        inputMode="decimal"
        value={displayValue}
        onChange={handleChange}
        placeholder="0"
        className="w-full pl-16 pr-5 py-5 text-4xl font-bold text-gray-800 bg-white rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all duration-150 tabular-nums"
      />
    </div>
  )
}
