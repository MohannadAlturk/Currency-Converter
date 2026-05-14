type Currency = 'EUR' | 'USD' | 'SYP'

interface ConversionResultsProps {
  amount: number
  base: Currency
  rates: Partial<Record<Currency, number>>
}

const ALL_CURRENCIES: Currency[] = ['EUR', 'USD', 'SYP']

function formatResult(value: number, currency: Currency): string {
  if (currency === 'SYP') {
    // Syrian Pound: integer values, comma-separated thousands
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(value))
  }
  // EUR / USD: two decimal places
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export default function ConversionResults({ amount, base, rates }: ConversionResultsProps) {
  const targets = ALL_CURRENCIES.filter((c) => c !== base)
  const hasRates = targets.some((c) => rates[c] !== undefined)

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm p-5 space-y-4">
      <p className="text-sm font-medium text-gray-400">
        {amount > 0
          ? `${new Intl.NumberFormat('en-US').format(amount)} ${base} equals today:`
          : `0 ${base} equals today:`}
      </p>

      {targets.map((currency) => {
        const rate = rates[currency]
        const converted = rate !== undefined ? amount * rate : null

        return (
          <div key={currency} className="flex items-baseline justify-between gap-4">
            <div className="min-w-0">
              <span className="text-4xl font-bold text-gray-900 tabular-nums leading-none">
                {converted !== null ? formatResult(converted, currency) : '–'}
              </span>
            </div>
            <span className="text-lg font-semibold text-gray-400 shrink-0">{currency}</span>
          </div>
        )
      })}

      {/* Show hint when rates are not yet available */}
      {!hasRates && (
        <p className="text-xs text-gray-300 pt-1">Rates loading …</p>
      )}
    </div>
  )
}
