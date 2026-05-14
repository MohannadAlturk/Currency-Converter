import { NextRequest, NextResponse } from 'next/server'

type Currency = 'EUR' | 'USD' | 'SYP'
const VALID_CURRENCIES: Currency[] = ['EUR', 'USD', 'SYP']

// Server-side in-memory cache (reset on deploy, which is fine for daily rates)
const cache = new Map<Currency, { rates: Record<string, number>; timestamp: number }>()
const CACHE_TTL = 60 * 60 * 1000 // 1 hour

export async function GET(request: NextRequest) {
  const base = request.nextUrl.searchParams.get('base') as Currency

  if (!base || !VALID_CURRENCIES.includes(base)) {
    return NextResponse.json({ error: 'Invalid base currency' }, { status: 400 })
  }

  // Return cached data if still fresh
  const cached = cache.get(base)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return NextResponse.json({ rates: cached.rates, timestamp: cached.timestamp })
  }

  try {
    // open.er-api.com: free, no API key, supports SYP, updates daily
    const res = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
      next: { revalidate: 3600 },
    })

    if (!res.ok) throw new Error(`API status ${res.status}`)

    const data = await res.json()

    if (data.result !== 'success') throw new Error('API returned error result')

    // Extract only the two target currencies
    const targets = VALID_CURRENCIES.filter((c) => c !== base)
    const rates: Record<string, number> = {}
    for (const currency of targets) {
      if (typeof data.rates[currency] === 'number') {
        rates[currency] = data.rates[currency]
      }
    }

    const timestamp = Date.now()
    cache.set(base, { rates, timestamp })

    return NextResponse.json({ rates, timestamp })
  } catch (err) {
    console.error('[rates API]', err)
    return NextResponse.json(
      { error: 'Could not load exchange rates.' },
      { status: 500 }
    )
  }
}
