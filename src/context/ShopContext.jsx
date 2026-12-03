import { createContext, useContext, useState } from "react";
import { wishlistData, initialCart } from "../data/wishlist";

const ShopContext = createContext();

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

export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState(wishlistData);
  const [cart, setCart] = useState(initialCart);
  const [orders, setOrders] = useState(demoOrders);

  const removeFromWishlist = (id) =>
    setWishlist((prev) => prev.filter((item) => item.id !== id));

  const addToWishlist = (product) =>
    setWishlist((prev) =>
      prev.some((i) => i.id === product.id) ? prev : [...prev, product]
    );

  const addToCart = (product, qty = 1) =>
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        { id: product.id, name: product.name, price: product.price, image: product.image, qty },
      ];
    });

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, qty) =>
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item))
    );

  const clearCart = () => setCart([]);

  const addOrder = (order) => setOrders((prev) => [order, ...prev]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <ShopContext.Provider
      value={{
        wishlist,
        cart,
        orders,
        removeFromWishlist,
        addToWishlist,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        addOrder,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);