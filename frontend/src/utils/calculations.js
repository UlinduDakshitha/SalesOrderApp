// Line-level and order-level calculations, matching the formulas in the spec:
// Excl Amount = Quantity * Price
// Tax Amount  = Excl Amount * Tax Rate / 100
// Incl Amount = Excl Amount + Tax Amount

export function calculateLine(quantity, price, taxRate) {
  const qty = Number(quantity) || 0
  const p = Number(price) || 0
  const rate = Number(taxRate) || 0

  const exclAmount = qty * p
  const taxAmount = (exclAmount * rate) / 100
  const inclAmount = exclAmount + taxAmount

  return {
    exclAmount: round2(exclAmount),
    taxAmount: round2(taxAmount),
    inclAmount: round2(inclAmount)
  }
}

export function calculateOrderTotals(lines) {
  const totalExcl = lines.reduce((sum, l) => sum + (Number(l.exclAmount) || 0), 0)
  const totalTax = lines.reduce((sum, l) => sum + (Number(l.taxAmount) || 0), 0)
  const totalIncl = lines.reduce((sum, l) => sum + (Number(l.inclAmount) || 0), 0)

  return {
    totalExcl: round2(totalExcl),
    totalTax: round2(totalTax),
    totalIncl: round2(totalIncl)
  }
}

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}
