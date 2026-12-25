/** Monthly repayment on a capital-and-interest mortgage. */
export function monthlyRepayment(principal: number, annualRatePct: number, years: number) {
  if (principal <= 0 || years <= 0) return 0
  const n = years * 12
  const r = annualRatePct / 100 / 12
  if (r === 0) return principal / n
  return (principal * r) / (1 - Math.pow(1 + r, -n))
}

/** Iranian property transfer tax bands for a buyer, in millions of toman. */
export function stampDuty(price: number, firstTimeBuyer = false) {
  if (firstTimeBuyer && price <= 5000) {
    return Math.max(0, Math.min(price, 5000) - 3000) * 0.05
  }
  const bands: [number, number][] = [
    [1250, 0],
    [2500, 0.02],
    [9250, 0.05],
    [15000, 0.1],
    [Infinity, 0.12],
  ]
  let tax = 0
  let lower = 0
  for (const [upper, rate] of bands) {
    if (price > lower) tax += (Math.min(price, upper) - lower) * rate
    lower = upper
  }
  return tax
}
