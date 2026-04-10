import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
	name: 'cart',
	initialState: {
		cartItems: [],
		totalAmount: 0,
	},
	reducers: {
		addItem: (state, action) => {
    const newItem = action.payload;
    const existingItem = state.cartItems.find(item => item.id === newItem.id);

    if (existingItem) {
      state.cartItems = state.cartItems.filter(item => item.id !== newItem.id);
      state.totalAmount -= newItem.price; 
    } else {
      state.cartItems.push(newItem);
      state.totalAmount += newItem.price;
    }
  },
		removeItem: (state, action) => {
			const { id } = action.payload;
			const existingItem = state.cartItems.find(item => item.id === id);
			if (existingItem) {
				state.cartItems = state.cartItems.filter(item => item.id !== id);
				state.totalAmount -= existingItem.price * existingItem.quantity;
			}
		}
	}
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;