import React from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <div className="nav container">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ fontWeight: 800, fontSize: 18 }}>QRMenu</div>
        <div style={{ color: "#6b7280" }}>Digital ordering</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <Link to="/" className="btn secondary">
          Home
        </Link>
        <Link to="/menu" className="btn">
          Menu
        </Link>
        <Link to="/admin" className="btn secondary">
          Admin
        </Link>
      </div>
    </div>
  );
}
