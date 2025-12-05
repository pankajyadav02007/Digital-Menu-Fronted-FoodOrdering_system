import React from "react";
import Navbar from "../components/Navbar";

export default function DriverPanel() {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Driver Panel (Demo)</h2>
          <p>
            Driver simulation runs automatically after orders are created. Use
            the Admin and Order pages to test.
          </p>
        </div>
      </div>
    </>
  );
}
