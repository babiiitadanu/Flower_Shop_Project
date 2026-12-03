
import { Routes, Route } from "react-router-dom";

import Wishlist from "./pages/Wishlist";
import HomeStyle1 from "./pages/HomeStyle1";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderTracking from "./pages/OrderTracking";
import MyAccount from "./pages/MyAccount";
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";

import ScrollTop from "./components/ScrollTop";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Wishlist />} />

        <Route path="/home-1" element={<HomeStyle1 />} />

        <Route path="/shop" element={<Shop />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/order-tracking" element={<OrderTracking />} />

        <Route path="/my-account" element={<MyAccount />} />

        <Route path="/sign-in" element={<SignIn />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <ScrollTop />
    </>
  );
}

export default App;
