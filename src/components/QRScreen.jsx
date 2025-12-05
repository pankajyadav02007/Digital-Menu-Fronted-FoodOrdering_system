import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { supabase } from "../supabaseClient";

export default function QRScreen() {
  const menuURL = `${import.meta.env.VITE_FRONTEND_URL}/menu/${
    import.meta.env.VITE_RESTAURANT_ID
  }`;

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: menuURL },
    });
  };

  return (
    <div className="container">
      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: "0 0 260px", textAlign: "center" }}>
          <div className="card">
            <QRCodeSVG value={menuURL} size={200} />
            <p>Scan this QR to open menu</p>
            <button
              className="btn"
              onClick={signInWithGoogle}
              style={{ marginTop: 10 }}
            >
              Sign In with Google
            </button>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <h2>Welcome to Our Restaurant</h2>
          <p>Scan QR or sign in to start ordering.</p>
        </div>
      </div>
    </div>
  );
}
