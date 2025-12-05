import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { adminListOrders } from "../utils/fakeApi";

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    adminListOrders().then(setOrders);
    const handler = () => adminListOrders().then(setOrders);
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Admin Panel (Demo)</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {orders.length === 0 && <div>No orders yet</div>}
            {orders.map((o) => (
              <div
                key={o.id}
                style={{
                  padding: 12,
                  border: "1px solid #f1f5f9",
                  borderRadius: 10,
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    #{o.id} — {o.customer?.name}
                  </div>
                  <div>{o.status}</div>
                </div>
                <div style={{ color: "#6b7280" }}>Total: ₹{o.total}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
