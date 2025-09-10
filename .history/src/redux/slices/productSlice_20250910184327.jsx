import { createSlice } from '@reduxjs/toolkit'
const initialState = {
  products: [],
  selectedProduct: {}
}
export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {}
})


