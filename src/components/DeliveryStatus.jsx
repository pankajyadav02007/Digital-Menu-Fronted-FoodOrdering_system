import React from "react";

const steps = [
  { key: "confirmed", label: "Confirmed" },
  { key: "accepted", label: "Accepted" },
  { key: "preparing", label: "Preparing" },
  { key: "on_way", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
];

export default function DeliveryStatus({ status }) {
  const curIndex = steps.findIndex((s) => s.key === status);
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        overflowX: "auto",
      }}
    >
      {steps.map((s, i) => (
        <div
          key={s.key}
          style={{
            minWidth: 140,
            padding: 12,
            borderRadius: 10,
            background:
              i <= curIndex
                ? "linear-gradient(90deg,#eef2ff,#e0f2fe)"
                : "#f8fafc",
            border:
              i <= curIndex
                ? "1px solid rgba(37,99,235,0.12)"
                : "1px solid #f1f5f9",
            textAlign: "center",
          }}
        >
          <div style={{ fontWeight: 700 }}>{s.label}</div>
          <div style={{ color: "#6b7280", fontSize: 13 }}>
            {i <= curIndex ? "Done" : "Pending"}
          </div>
        </div>
      ))}
    </div>
  );
}
