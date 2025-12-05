import React from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QRGenerator() {
  const menuURL = `${import.meta.env.VITE_FRONTEND_URL}/menu/${
    import.meta.env.VITE_RESTAURANT_ID
  }`;

  return (
    <div
      className="card qr-card"
      style={{ maxWidth: 380, margin: "20px auto" }}
    >
      <QRCodeSVG value={menuURL} size={200} />
      <h3>Scan this QR to open menu</h3>
      <p style={{ color: "#6b7280" }}>
        Visitors can scan to open the restaurant menu on their phone
      </p>
      <a className="btn" href={menuURL}>
        Open Menu
      </a>
    </div>
  );
}
