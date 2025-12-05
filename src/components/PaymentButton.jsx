import React from "react";

export default function PaymentButton({ amount, onSuccess }) {
  const pay = async () => {
    // simulate a payment popup
    const ok = window.confirm(
      `Pay ₹${amount} using simulated Razorpay? (OK = success)`
    );
    if (ok) {
      // simulate payment id
      const paymentId = "pay_" + Math.random().toString(36).slice(2, 9);
      onSuccess({ paymentId, provider: "razorpay" });
    } else {
      alert("Payment cancelled");
    }
  };

  return (
    <button className="btn" onClick={pay}>
      Pay ₹{amount}
    </button>
  );
}
