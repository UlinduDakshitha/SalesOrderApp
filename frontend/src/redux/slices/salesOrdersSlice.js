import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { salesOrdersApi } from '../../services/api'

export const fetchSalesOrders = createAsyncThunk('salesOrders/fetchAll', async () => {
  const res = await salesOrdersApi.getAll()
  return res.data
})

export const fetchSalesOrderById = createAsyncThunk('salesOrders/fetchById', async (id) => {
  const res = await salesOrdersApi.getById(id)
  return res.data
})

export const createSalesOrder = createAsyncThunk('salesOrders/create', async (payload) => {
  const res = await salesOrdersApi.create(payload)
  return res.data
})

export const updateSalesOrder = createAsyncThunk('salesOrders/update', async ({ id, payload }) => {
  const res = await salesOrdersApi.update(id, payload)
  return res.data
})

const salesOrdersSlice = createSlice({
  name: 'salesOrders',
  initialState: { list: [], current: null, status: 'idle', error: null },
  reducers: {
    clearCurrentOrder: (state) => { state.current = null }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalesOrders.pending, (state) => { state.status = 'loading' })
      .addCase(fetchSalesOrders.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchSalesOrders.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchSalesOrderById.fulfilled, (state, action) => {
        state.current = action.payload
      })
      .addCase(createSalesOrder.fulfilled, (state, action) => {
        state.current = action.payload
      })
      .addCase(updateSalesOrder.fulfilled, (state, action) => {
        state.current = action.payload
      })
  }
})

export const { clearCurrentOrder } = salesOrdersSlice.actions
export default salesOrdersSlice.reducer
