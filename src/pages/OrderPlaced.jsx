import React from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function OrderPlaced() {
  const { orderId } = useParams();
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card center">
          <h2>Order Placed</h2>
          <p>
            Your order <b>#{orderId}</b> has been placed successfully.
          </p>
          <Link to={`/order/${orderId}`} className="btn">
            Track Order
          </Link>
        </div>
      </div>
    </>
  );
}
