'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import CurrencySelector from '@/components/CurrencySelector'
import ConverterInput from '@/components/ConverterInput'
import ConversionResults from '@/components/ConversionResults'
import ExchangeInfo from '@/components/ExchangeInfo'

type Currency = 'EUR' | 'USD' | 'SYP'

interface RatesData {
  rates: Partial<Record<Currency, number>>
  timestamp: number
}

// Module-level client cache — survives re-renders, cleared only on full page reload
const clientCache: Partial<Record<Currency, RatesData>> = {}

export default function HomePage() {
  const [baseCurrency, setBaseCurrency] = useState<Currency>('EUR')
  const [inputValue, setInputValue] = useState('')
  const [rates, setRates] = useState<Partial<Record<Currency, number>>>({})
  const [timestamp, setTimestamp] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRates = useCallback(async (base: Currency) => {
    // Serve from client cache when available
    if (clientCache[base]) {
      setRates(clientCache[base]!.rates)
      setTimestamp(clientCache[base]!.timestamp)
      setError(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch(`/api/rates?base=${base}`)
      const data = await res.json()

      if (!res.ok || data.error) throw new Error(data.error ?? 'API error')

      clientCache[base] = { rates: data.rates, timestamp: data.timestamp }
      setRates(data.rates)
      setTimestamp(data.timestamp)
    } catch {
      setError('Could not load exchange rates.')
      setRates({})
      setTimestamp(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Fetch rates whenever the user picks a different base currency
  useEffect(() => {
    fetchRates(baseCurrency)
  }, [baseCurrency, fetchRates])

  // Parse input once — all children use this derived value
  const amount = useMemo(() => {
    const parsed = parseFloat(inputValue)
    return isNaN(parsed) ? 0 : parsed
  }, [inputValue])

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-10 pb-20">
      <div className="w-full max-w-sm space-y-5">

        {/* ── Header ── */}
        <header className="text-center pt-2 pb-1">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Currency Converter
          </h1>
          <p className="text-sm text-gray-400 mt-1">EUR · USD · SYP</p>
        </header>

        {/* ── 1. Currency selector ── */}
        <CurrencySelector selected={baseCurrency} onChange={setBaseCurrency} />

        {/* ── 2. Amount input ── */}
        <ConverterInput
          value={inputValue}
          onChange={setInputValue}
          currency={baseCurrency}
        />

        {/* ── 3. Live-Ergebnisse ── */}
        <ConversionResults amount={amount} base={baseCurrency} rates={rates} />

        {/* ── 4. Rate details & status ── */}
        <ExchangeInfo
          base={baseCurrency}
          rates={rates}
          timestamp={timestamp}
          isLoading={isLoading}
          error={error}
        />

      </div>
    </main>
  )
}
