import { createSlice } from "@reduxjs/toolkit";
import { wishlistData, initialCart } from "../data/wishlist";

/* Test ke liye pehle se ek demo order */
const demoOrders = [
  {
    number: "#FIAMA-12345",
    email: "demo@example.com",
    date: "December 1, 2026",
    step: 2, // 0 Placed, 1 Processing, 2 Shipped, 3 Out for Delivery, 4 Delivered
    items: [
      { name: "Premium Joyful", qty: 1, price: 65 },
      { name: "The White Rose", qty: 2, price: 85 },
    ],
    shipping: 15,
    discount: 0,
    total: 250,
    method: "Cash on delivery",
  },
];

const shopSlice = createSlice({
  name: "shop",
  initialState: {
    wishlist: wishlistData,
    cart: initialCart,
    orders: demoOrders,
  },
  reducers: {
    removeFromWishlist(state, action) {
      state.wishlist = state.wishlist.filter((item) => item.id !== action.payload);
    },

    addToWishlist(state, action) {
      if (!state.wishlist.some((item) => item.id === action.payload.id)) {
        state.wishlist.push(action.payload);
      }
    },

    addToCart: {
      reducer(state, action) {
        const { product, qty } = action.payload;
        const found = state.cart.find((item) => item.id === product.id);
        if (found) {
          found.qty += qty;
        } else {
          state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty,
          });
        }
      },
      // dispatch(addToCart(product, qty)) likhne ke liye
      prepare(product, qty = 1) {
        return { payload: { product, qty } };
      },
    },

    removeFromCart(state, action) {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    updateQty: {
      reducer(state, action) {
        const { id, qty } = action.payload;
        const item = state.cart.find((i) => i.id === id);
        if (item) item.qty = Math.max(1, qty);
      },
      // dispatch(updateQty(id, qty)) likhne ke liye
      prepare(id, qty) {
        return { payload: { id, qty } };
      },
    },

    clearCart(state) {
      state.cart = [];
    },

    addOrder(state, action) {
      state.orders.unshift(action.payload);
    },
  },
});

export const {
  removeFromWishlist,
  addToWishlist,
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
  addOrder,
} = shopSlice.actions;


export const selectWishlist = (state) => state.shop.wishlist;
export const selectCart = (state) => state.shop.cart;
export const selectOrders = (state) => state.shop.orders;
export const selectCartCount = (state) =>
  state.shop.cart.reduce((sum, item) => sum + item.qty, 0);
export const selectCartTotal = (state) =>
  state.shop.cart.reduce((sum, item) => sum + item.qty * item.price, 0);

export default shopSlice.reducer;