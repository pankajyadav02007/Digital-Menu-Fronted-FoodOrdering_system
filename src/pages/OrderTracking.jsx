import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { getOrder, subscribeOrders } from "../utils/fakeApi";
import TrackingMap from "../components/TrackingMap";
import DeliveryStatus from "../components/DeliveryStatus";

export default function OrderTracking() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [driverLoc, setDriverLoc] = useState(null);

  useEffect(() => {
    const initial = getOrder(orderId);
    setOrder(initial);

    const unsub = subscribeOrders((orders) => {
      const found = orders.find((o) => String(o.id) === String(orderId));
      if (found) {
        setOrder(found);
        if (found.driverLoc) setDriverLoc(found.driverLoc);
      }
    });
    return () => unsub();
  }, [orderId]);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Order Tracking — #{orderId}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 360px",
              gap: 20,
            }}
          >
            <div>
              <TrackingMap
                driverLoc={driverLoc}
                customerLoc={order?.customer}
              />
              <div style={{ marginTop: 12 }}>
                <h4>Delivery Status</h4>
                <DeliveryStatus status={order?.status || "confirmed"} />
              </div>
            </div>
            <div>
              <div className="card">
                <h4>Order Summary</h4>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ color: "#6b7280" }}>Customer</div>
                  <div style={{ fontWeight: 700 }}>{order?.customer?.name}</div>
                  <div style={{ color: "#6b7280" }}>
                    {order?.customer?.phone}
                  </div>
                </div>
                <div style={{ color: "#6b7280" }}>Items</div>
                {order?.items?.map((it) => (
                  <div
                    key={it.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "6px 0",
                    }}
                  >
                    {it.name} x {it.qty} <b>₹{it.price * it.qty}</b>
                  </div>
                ))}
                <div className="total-row" style={{ marginTop: 6 }}>
                  <div>Total</div>
                  <div>₹{order?.total}</div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <h4>Driver</h4>
                  {order?.driver ? (
                    <div>
                      <div style={{ fontWeight: 700 }}>{order.driver.name}</div>
                      <div style={{ color: "#6b7280" }}>
                        {order.driver.phone}
                      </div>
                    </div>
                  ) : (
                    <div style={{ color: "#6b7280" }}>
                      Driver not assigned yet
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
