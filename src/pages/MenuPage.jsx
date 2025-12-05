import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import MenuCard from "../components/MenuCard";
import CartPreview from "../components/CartPreview";
import { useCart } from "../CartContexts/CartContext.jsx";

const API_BASE = "http://192.168.1.137:5000";

export default function MenuPage() {
  const { addToCart } = useCart();
  const { id } = useParams(); // restaurant_id
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/menu?restId=${id}`);
        if (!res.ok) throw new Error("Failed to fetch menu");
        const data = await res.json();
        setMenu(data);
      } catch (err) {
        console.error(err);
        setError("Could not load menu");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [id]);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Menu</h2>

          <div className="menu-list">
            {menu.map((mi) => (
              <MenuCard key={mi.id} item={mi} onAdd={addToCart} />
            ))}
          </div>
        </div>
      </div>

      <CartPreview />
    </>
  );
}
