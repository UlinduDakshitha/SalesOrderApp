import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchClients } from '../redux/slices/clientsSlice'
import { fetchItems } from '../redux/slices/itemsSlice'
import {
  fetchSalesOrderById,
  createSalesOrder,
  updateSalesOrder,
  clearCurrentOrder
} from '../redux/slices/salesOrdersSlice'
import OrderItemsTable from '../components/OrderItemsTable'
import { calculateOrderTotals } from '../utils/calculations'

const emptyLine = () => ({
  itemId: '', itemCode: '', description: '', note: '',
  quantity: 1, price: 0, taxRate: 0, exclAmount: 0, taxAmount: 0, inclAmount: 0
})

// Screen 1 - Sales Order.
export default function SalesOrder() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { list: clients } = useSelector((state) => state.clients)
  const { list: items } = useSelector((state) => state.items)
  const { current: existingOrder } = useSelector((state) => state.salesOrders)

  const [clientId, setClientId] = useState('')
  const [address, setAddress] = useState({ address1: '', address2: '', address3: '', city: '', state: '', postCode: '' })
  const [invoiceNo, setInvoiceNo] = useState('')
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [referenceNo, setReferenceNo] = useState('')
  const [lines, setLines] = useState([emptyLine()])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    dispatch(fetchClients())
    dispatch(fetchItems())
    if (isEdit) {
      dispatch(fetchSalesOrderById(id))
    } else {
      dispatch(clearCurrentOrder())
    }
  }, [dispatch, id, isEdit])

  // Populate the form once an existing order loads (edit mode)
  useEffect(() => {
    if (isEdit && existingOrder && String(existingOrder.id) === String(id)) {
      setClientId(existingOrder.clientId)
      setAddress({
        address1: existingOrder.address1 || '',
        address2: existingOrder.address2 || '',
        address3: existingOrder.address3 || '',
        city: existingOrder.city || '',
        state: existingOrder.state || '',
        postCode: existingOrder.postCode || ''
      })
      setInvoiceNo(existingOrder.invoiceNo || '')
      setInvoiceDate(existingOrder.invoiceDate ? existingOrder.invoiceDate.slice(0, 10) : '')
      setReferenceNo(existingOrder.referenceNo || '')
      setLines(
        existingOrder.details.map((d) => ({
          itemId: d.itemId, itemCode: d.itemCode, description: d.description,
          note: d.note, quantity: d.quantity, price: d.price, taxRate: d.taxRate,
          exclAmount: d.exclAmount, taxAmount: d.taxAmount, inclAmount: d.inclAmount
        }))
      )
    }
  }, [existingOrder, isEdit, id])

  // Customer selected -> auto-fill address fields (spec item 2 on Screen 1)
  const handleClientChange = (value) => {
    setClientId(value)
    const client = clients.find((c) => String(c.id) === String(value))
    if (client) {
      setAddress({
        address1: client.address1 || '',
        address2: client.address2 || '',
        address3: client.address3 || '',
        city: client.city || '',
        state: client.state || '',
        postCode: client.postCode || ''
      })
    }
  }

  const handleChangeLine = (index, updatedLine) => {
    const next = [...lines]
    next[index] = updatedLine
    setLines(next)
  }

  const handleAddLine = () => setLines([...lines, emptyLine()])
  const handleRemoveLine = (index) => setLines(lines.filter((_, i) => i !== index))

  const totals = calculateOrderTotals(lines)

  const handleSave = async () => {
    if (!clientId) {
      alert('Please select a customer.')
      return
    }
    const validLines = lines.filter((l) => l.itemId)
    if (validLines.length === 0) {
      alert('Please add at least one item.')
      return
    }

    const payload = {
      invoiceNo,
      invoiceDate,
      referenceNo,
      clientId: Number(clientId),
      ...address,
      details: validLines.map((l) => ({
        itemId: Number(l.itemId),
        note: l.note,
        quantity: Number(l.quantity),
        taxRate: Number(l.taxRate)
      }))
    }

    setSaving(true)
    try {
      if (isEdit) {
        await dispatch(updateSalesOrder({ id, payload })).unwrap()
      } else {
        await dispatch(createSalesOrder(payload)).unwrap()
      }
      navigate('/')
    } catch (err) {
      alert('Failed to save order: ' + (err?.message || 'Unknown error'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-4 flex items-center justify-between rounded-t-lg bg-brand-700 px-4 py-3">
        <h1 className="text-lg font-semibold text-white">Sales Order</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Order'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded bg-gray-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-600"
          >
            Back
          </button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 rounded-lg bg-white p-4 shadow md:grid-cols-2">
        {/* Customer + address */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Customer Name</label>
          <select
            className="w-full rounded border border-gray-300 p-2"
            value={clientId}
            onChange={(e) => handleClientChange(e.target.value)}
          >
            <option value="">Select customer</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <input className="w-full rounded border border-gray-300 p-2" placeholder="Address 1"
            value={address.address1} onChange={(e) => setAddress({ ...address, address1: e.target.value })} />
          <input className="w-full rounded border border-gray-300 p-2" placeholder="Address 2"
            value={address.address2} onChange={(e) => setAddress({ ...address, address2: e.target.value })} />
          <input className="w-full rounded border border-gray-300 p-2" placeholder="Address 3"
            value={address.address3} onChange={(e) => setAddress({ ...address, address3: e.target.value })} />
          <input className="w-full rounded border border-gray-300 p-2" placeholder="City"
            value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
          <input className="w-full rounded border border-gray-300 p-2" placeholder="State"
            value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
          <input className="w-full rounded border border-gray-300 p-2" placeholder="Post Code"
            value={address.postCode} onChange={(e) => setAddress({ ...address, postCode: e.target.value })} />
        </div>

        {/* Invoice details - free text, per spec item 3 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Invoice No.</label>
          <input className="w-full rounded border border-gray-300 p-2"
            value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />

          <label className="block text-sm font-medium text-gray-700">Invoice Date</label>
          <input type="date" className="w-full rounded border border-gray-300 p-2"
            value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />

          <label className="block text-sm font-medium text-gray-700">Reference No</label>
          <input className="w-full rounded border border-gray-300 p-2"
            value={referenceNo} onChange={(e) => setReferenceNo(e.target.value)} />
        </div>
      </div>

      <OrderItemsTable
        items={items}
        lines={lines}
        onChangeLine={handleChangeLine}
        onAddLine={handleAddLine}
        onRemoveLine={handleRemoveLine}
      />

      <div className="mt-4 flex justify-end">
        <div className="w-64 space-y-1 rounded-lg bg-white p-4 shadow">
          <div className="flex justify-between text-sm"><span>Total Excl</span><span>{totals.totalExcl.toFixed(2)}</span></div>
          <div className="flex justify-between text-sm"><span>Total Tax</span><span>{totals.totalTax.toFixed(2)}</span></div>
          <div className="flex justify-between border-t border-gray-200 pt-1 font-semibold"><span>Total Incl</span><span>{totals.totalIncl.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  )
}
