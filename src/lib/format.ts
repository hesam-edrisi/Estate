const tomanNumber = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 })

/**
 * Prices in data are in millions of toman. Show them in billions of toman,
 * or in millions when the amount is under one billion (e.g. price per sq ft).
 */
export function formatPrice(n: number) {
  if (n >= 1000) return `${tomanNumber.format(n / 1000)} billion toman`
  return `${tomanNumber.format(n)} million toman`
}

/** 640 bn toman / 1,150 bn toman, for map pins and filter labels. */
export function formatPriceShort(n: number) {
  return `${tomanNumber.format(n / 1000)} bn toman`
}

export const formatNumber = (n: number) => new Intl.NumberFormat('en-GB').format(n)

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-GB', opts).format(new Date(iso + 'T12:00:00'))
}
