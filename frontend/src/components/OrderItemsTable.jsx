import { calculateLine } from '../utils/calculations'

// Renders the editable line-items grid for Screen 1 (Item Code / Description dropdowns,
// Note, Quantity, Price, Tax, and the three calculated amount columns).
export default function OrderItemsTable({ items, lines, onChangeLine, onAddLine, onRemoveLine }) {
  const handleItemSelect = (index, itemId) => {
    const item = items.find((i) => String(i.id) === String(itemId))
    if (!item) return
    const { exclAmount, taxAmount, inclAmount } = calculateLine(
      lines[index].quantity || 1,
      item.price,
      item.defaultTaxRate
    )
    onChangeLine(index, {
      ...lines[index],
      itemId: item.id,
      itemCode: item.itemCode,
      description: item.description,
      price: item.price,
      taxRate: item.defaultTaxRate,
      quantity: lines[index].quantity || 1,
      exclAmount,
      taxAmount,
      inclAmount
    })
  }

  const handleNumberChange = (index, field, value) => {
    const line = { ...lines[index], [field]: value }
    const { exclAmount, taxAmount, inclAmount } = calculateLine(line.quantity, line.price, line.taxRate)
    onChangeLine(index, { ...line, exclAmount, taxAmount, inclAmount })
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-300">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left font-semibold text-gray-700">Item Code</th>
            <th className="p-2 text-left font-semibold text-gray-700">Description</th>
            <th className="p-2 text-left font-semibold text-gray-700">Note</th>
            <th className="p-2 text-right font-semibold text-gray-700">Quantity</th>
            <th className="p-2 text-right font-semibold text-gray-700">Price</th>
            <th className="p-2 text-right font-semibold text-gray-700">Tax %</th>
            <th className="p-2 text-right font-semibold text-gray-700">Excl Amount</th>
            <th className="p-2 text-right font-semibold text-gray-700">Tax Amount</th>
            <th className="p-2 text-right font-semibold text-gray-700">Incl Amount</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line, index) => (
            <tr key={index} className="border-t border-gray-200 even:bg-gray-50">
              <td className="p-1">
                <select
                  className="w-32 rounded border border-gray-300 p-1"
                  value={line.itemId || ''}
                  onChange={(e) => handleItemSelect(index, e.target.value)}
                >
                  <option value="">Select</option>
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>{i.itemCode}</option>
                  ))}
                </select>
              </td>
              <td className="p-1">
                <select
                  className="w-48 rounded border border-gray-300 p-1"
                  value={line.itemId || ''}
                  onChange={(e) => handleItemSelect(index, e.target.value)}
                >
                  <option value="">Select</option>
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>{i.description}</option>
                  ))}
                </select>
              </td>
              <td className="p-1">
                <input
                  className="w-32 rounded border border-gray-300 p-1"
                  value={line.note || ''}
                  onChange={(e) => onChangeLine(index, { ...line, note: e.target.value })}
                />
              </td>
              <td className="p-1">
                <input
                  type="number"
                  min="0"
                  className="w-20 rounded border border-gray-300 p-1 text-right"
                  value={line.quantity || ''}
                  onChange={(e) => handleNumberChange(index, 'quantity', e.target.value)}
                />
              </td>
              <td className="p-1 text-right pr-2">{Number(line.price || 0).toFixed(2)}</td>
              <td className="p-1">
                <input
                  type="number"
                  min="0"
                  className="w-16 rounded border border-gray-300 p-1 text-right"
                  value={line.taxRate ?? ''}
                  onChange={(e) => handleNumberChange(index, 'taxRate', e.target.value)}
                />
              </td>
              <td className="p-1 text-right pr-2">{Number(line.exclAmount || 0).toFixed(2)}</td>
              <td className="p-1 text-right pr-2">{Number(line.taxAmount || 0).toFixed(2)}</td>
              <td className="p-1 text-right pr-2 font-medium">{Number(line.inclAmount || 0).toFixed(2)}</td>
              <td className="p-1 text-center">
                <button
                  type="button"
                  className="text-red-600 hover:text-red-800"
                  onClick={() => onRemoveLine(index)}
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        onClick={onAddLine}
        className="m-2 rounded bg-brand-500 px-3 py-1 text-sm text-white hover:bg-brand-600"
      >
        + Add Item
      </button>
    </div>
  )
}
