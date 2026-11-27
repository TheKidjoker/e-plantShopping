import { createSlice } from '@reduxjs/toolkit';

// Redux slice that holds the Paradise Nursery shopping cart.
// Each cart item looks like: { name, image, description, cost: '$15', quantity: 1 }
export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    // Add a plant to the cart. If it is already there, bump its quantity.
    addItem: (state, action) => {
      const { name, image, description, cost } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ name, image, description, cost, quantity: 1 });
      }
    },

    // Remove a plant from the cart entirely. Payload is the plant name.
    removeItem: (state, action) => {
      const name = typeof action.payload === 'string' ? action.payload : action.payload.name;
      state.items = state.items.filter((item) => item.name !== name);
    },

    // Set a plant's quantity. Payload: { name, quantity }.
    // A quantity of 0 or less removes the plant from the cart.
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.name === name);
      if (!itemToUpdate) return;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
      } else {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export default CartSlice.reducer;
