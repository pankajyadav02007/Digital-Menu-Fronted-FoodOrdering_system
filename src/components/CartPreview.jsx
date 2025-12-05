import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContexts/CartContext";

export default function CartPreview() {
  const { cart, total, updateQty, removeFromCart } = useCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  return (
    <div
      className="card"
      style={{ position: "fixed", right: 20, bottom: 20, width: 300 }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <b>Cart</b> <small style={{ color: "#6b7280" }}>{count} items</small>
        </div>
        <div className="badge">₹{total}</div>
      </div>
      <div style={{ marginTop: 10 }}>
        {cart.map((ci) => (
          <div
            key={ci.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{ci.name}</div>
              <small style={{ color: "#6b7280" }}>
                ₹{ci.price} x {ci.qty}
              </small>
            </div>
            <div>
              <button
                className="btn secondary"
                onClick={() => updateQty(ci.id, Math.max(1, ci.qty - 1))}
              >
                -
              </button>
              <span style={{ padding: "0 8px" }}>{ci.qty}</span>
              <button
                className="btn secondary"
                onClick={() => updateQty(ci.id, ci.qty + 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
        <Link to="/checkout" className="btn" style={{ flex: 1 }}>
          Go to Checkout
        </Link>
      </div>
    </div>
  );
}
