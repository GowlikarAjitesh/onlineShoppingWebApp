import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
  image?: string
}

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const item = action.payload;
      // console.log("This is slice = ", item, state.items);
      const existing = state.items.find(i => i.id == item.id);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        item.quantity = 1;
        state.items.push(item);
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    updateQuantity(state, action: PayloadAction<{id: string; quantity: number}>) {
      const { id, quantity } = action.payload
      const existing = state.items.find(i => i.id === id)
      if (existing) existing.quantity = quantity
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
