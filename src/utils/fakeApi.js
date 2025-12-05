// simple fake API using localStorage and an internal event system
const STORAGE_KEY = "qr_demo_orders_v1";
const EVENT_TARGET = new EventTarget();

function getOrders() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  EVENT_TARGET.dispatchEvent(
    new CustomEvent("ordersUpdated", { detail: orders })
  );
}

export function subscribeOrders(cb) {
  EVENT_TARGET.addEventListener("ordersUpdated", (e) => cb(e.detail));
  // initial emit
  cb(getOrders());
  return () => EVENT_TARGET.removeEventListener("ordersUpdated", cb);
}

export function createOrder({ items, customer, total, paymentMethod }) {
  const orders = getOrders();
  const id = orders.length ? orders[orders.length - 1].id + 1 : 1001;
  const order = {
    id,
    items,
    customer,
    total,
    paymentMethod,
    paymentStatus: paymentMethod === "COD" ? "pending" : "paid-simulated",
    status: "confirmed",
    driver: null,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  saveOrders(orders);

  // simulate admin auto-assign a driver after 6s
  setTimeout(() => assignDriver(order.id), 6000);
  return Promise.resolve(order);
}

export function getOrder(orderId) {
  const orders = getOrders();
  return orders.find((o) => Number(o.id) === Number(orderId));
}

function assignDriver(orderId) {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === Number(orderId));
  if (idx === -1) return;
  const driver = {
    id: "driver_" + Math.floor(Math.random() * 900 + 100),
    name: "Ravi",
    phone: "+91 98" + Math.floor(100000 + Math.random() * 900000),
  };
  orders[idx].driver = driver;
  orders[idx].status = "on_way";
  saveOrders(orders);
  // start driver location simulation for this order
  simulateDriver(orderId);
}

function simulateDriver(orderId) {
  // choose two coordinates: restaurant and customer
  // For demo use fixed coords (Delhi-ish) and move driver towards customer
  const start = {
    lat: 28.7041 + Math.random() * 0.01,
    lng: 77.1025 + Math.random() * 0.01,
  };
  const order = getOrder(orderId);
  const customer =
    order.customer && order.customer.lat && order.customer.lng
      ? { lat: order.customer.lat, lng: order.customer.lng }
      : { lat: 28.7048, lng: 77.1035 };

  let steps = 40;
  let i = 0;
  const interval = setInterval(() => {
    i++;
    const t = i / steps;
    const lat = start.lat + (customer.lat - start.lat) * t;
    const lng = start.lng + (customer.lng - start.lng) * t;

    // store driver location in localStorage under order
    const orders = getOrders();
    const idx = orders.findIndex((o) => o.id === Number(orderId));
    if (idx !== -1) {
      orders[idx].driverLoc = { lat, lng, ts: new Date().toISOString() };
      saveOrders(orders);
    }

    if (i >= steps) {
      clearInterval(interval);
      // mark delivered
      const orders2 = getOrders();
      const ix = orders2.findIndex((o) => o.id === Number(orderId));
      if (ix !== -1) {
        orders2[ix].status = "delivered";
        saveOrders(orders2);
      }
    }
  }, 2000); // every 2s
}

export function adminListOrders() {
  return Promise.resolve(getOrders());
}
