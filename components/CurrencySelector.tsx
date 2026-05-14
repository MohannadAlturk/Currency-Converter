type Currency = 'EUR' | 'USD' | 'SYP'

interface CurrencySelectorProps {
  selected: Currency
  onChange: (currency: Currency) => void
}

const CURRENCIES: { code: Currency; flag: string; name: string }[] = [
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'USD', flag: '🇺🇸', name: 'Dollar' },
  { code: 'SYP', flag: '🇸🇾', name: 'Lira' },
]

export default function CurrencySelector({ selected, onChange }: CurrencySelectorProps) {
  return (
    <div className="flex gap-3">
      {CURRENCIES.map(({ code, flag, name }) => {
        const isActive = selected === code
        return (
          <button
            key={code}
            onClick={() => onChange(code)}
            aria-pressed={isActive}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-4 rounded-2xl border-2 transition-all duration-200 select-none
              ${
                isActive
                  ? 'border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-200 scale-[1.03]'
                  : 'border-gray-200 bg-white text-gray-500 hover:border-blue-300 hover:text-blue-500 active:scale-95'
              }`}
          >
            <span className="text-2xl leading-none">{flag}</span>
            <span className="text-base font-bold tracking-wide">{code}</span>
            <span className={`text-xs ${isActive ? 'text-blue-100' : 'text-gray-400'}`}>
              {name}
            </span>
          </button>
        )
      })}
    </div>
  )
}
