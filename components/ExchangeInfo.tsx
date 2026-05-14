type Currency = 'EUR' | 'USD' | 'SYP'

interface ExchangeInfoProps {
  base: Currency
  rates: Partial<Record<Currency, number>>
  timestamp: number | null
  isLoading: boolean
  error: string | null
}

const ALL_CURRENCIES: Currency[] = ['EUR', 'USD', 'SYP']

function formatRate(rate: number, target: Currency): string {
  if (target === 'SYP') {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(rate)
  }
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(rate)
}

function formatTimestamp(ts: number): string {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts))
}

export default function ExchangeInfo({ base, rates, timestamp, isLoading, error }: ExchangeInfoProps) {
  const targets = ALL_CURRENCIES.filter((c) => c !== base)

  if (isLoading) {
    return (
      <div className="text-center py-3 text-gray-400 text-sm animate-pulse">
        Loading latest rates …
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center space-y-1">
        <p className="text-red-600 text-sm font-medium">Could not load exchange rates.</p>
        <p className="text-red-400 text-xs">Please try again later.</p>
      </div>
    )
  }

  const hasRates = targets.some((c) => rates[c] !== undefined)
  if (!hasRates) return null

  return (
    <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
        Today's Rate
      </p>

      {targets.map((currency) => {
        const rate = rates[currency]
        return (
          <p key={currency} className="text-sm text-gray-700">
            1 {base} ={' '}
            <span className="font-semibold tabular-nums">
              {rate !== undefined ? formatRate(rate, currency) : '–'}
            </span>{' '}
            {currency}
          </p>
        )
      })}

      {timestamp && (
        <p className="text-xs text-gray-400 pt-1">Updated: {formatTimestamp(timestamp)}</p>
      )}
    </div>
  )
}
