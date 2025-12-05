import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PaymentButton from "../components/PaymentButton";
import { createOrder } from "../utils/fakeApi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContexts/CartContext";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    lat: 28.7048,
    lng: 77.1035,
  });
  const [payment, setPayment] = useState("RAZORPAY");
  const navigate = useNavigate();

  useEffect(() => {
    // prefill from localStorage if available
  }, []);

  const placeOrder = async () => {
    if (!customer.name || !customer.phone)
      return alert("Please enter name & phone");
    const items = cart.map((c) => ({
      id: c.id,
      name: c.name,
      price: c.price,
      qty: c.qty,
    }));
    const order = await createOrder({
      items,
      customer,
      total,
      paymentMethod: payment,
    });
    clearCart();
    // if payment is simulated 'paid-simulated' already, go to tracking
    navigate(`/order/${order.id}`);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div
          className="card"
          style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}
        >
          <div>
            <h2>Checkout</h2>
            <div className="form">
              <input
                placeholder="Name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
              />
              <input
                placeholder="Phone"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
              />
              <textarea
                placeholder="Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
              />
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              >
                <option value="RAZORPAY">Razorpay</option>
                <option value="COD">Cash on Delivery</option>
              </select>
            </div>
            <div style={{ marginTop: 10 }}>
              <h4>Cart</h4>
              {cart.map((ci) => (
                <div
                  key={ci.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                  }}
                >
                  {ci.name} x {ci.qty} <b>₹{ci.price * ci.qty}</b>
                </div>
              ))}
              <div className="total-row">
                <div>Total</div>
                <div>₹{total}</div>
              </div>
            </div>
          </div>

          <div>
            <h3>Payment</h3>
            {payment === "RAZORPAY" ? (
              <PaymentButton
                amount={total}
                onSuccess={() => {
                  // simulated success - in our fake api the payment is already 'paid-simulated'
                  placeOrder();
                }}
              />
            ) : (
              <div>
                <p>Cash on delivery selected. Pay when food arrives.</p>
                <button className="btn" onClick={placeOrder}>
                  Place Order (COD)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
