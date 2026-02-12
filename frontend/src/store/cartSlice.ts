import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
  image: string
}
export interface CartProduct{
    id: string
  title: string
  price: number
  image: string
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
    addItem(state, action: PayloadAction<CartProduct>) {
      const item = action.payload;
      // console.log("This is slice = ", item, state.items);
      const existing = state.items.find(i => i.id == item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        const newItem = {...item, quantity: 1};
        state.items.push(newItem);
      }
    },
    reduceItem(state, action){
      const item = action.payload;
      const existing = state.items.find(i => i.id == item.id);
      if(existing){
        if(existing.quantity == 1){
          removeItem(item);
        }
        else{
          existing.quantity -= 1;
        }
      }
    },
    removeItem(state, action: PayloadAction<CartProduct>) {
      state.items = state.items.filter(i => i.id != action.payload.id);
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

export const { addItem, removeItem, updateQuantity, reduceItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
