import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MenuPage from "./pages/MenuPage";
import Checkout from "./pages/Checkout";
import AdminPanel from "./pages/AdminPanel";
import DriverPanel from "./pages/DriverPanel";
import OrderPlaced from "./pages/OrderPlaced";
import OrderTracking from "./pages/OrderTracking";
import { CartProvider } from "./CartContexts/CartContext";

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu/:id" element={<MenuPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:orderId" element={<OrderTracking />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/driver" element={<DriverPanel />} />
        <Route path="/placed/:orderId" element={<OrderPlaced />} />
      </Routes>
    </CartProvider>
  );
}
