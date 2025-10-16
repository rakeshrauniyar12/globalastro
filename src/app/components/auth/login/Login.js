// components/auth/LoginModal.jsx
"use client";
import { API_URL } from "@/app/congif";
import { useState } from "react";

export default function LoginModal({ onClose, onOtpRequested }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const requestOtp = async () => {
    setErr(null);
    if (!email) {
      setErr("Please enter email");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `https://shrilsastrovastulinks.com/backend/send_otp.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      const data = res.json();
      //   if (!res.ok) {
      //     const j = await res.json().catch(() => ({}));
      //     throw new Error(j?.message || "Failed to send OTP");
      //   }
      onOtpRequested(email);
    } catch (e) {
      setErr(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={backdropStyle}>
      <div style={modalStyle}>
        <h3>Login</h3>
        <p>Enter email to receive OTP</p>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        {err && <p style={{ color: "crimson" }}>{err}</p>}
        <div style={rowStyle}>
          <button onClick={onClose} style={rowStyleBtn}>
            Close
          </button>
          <button style={rowStyleBtn} onClick={requestOtp} disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}

const backdropStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};
const modalStyle = {
  background: "#fff",
  borderRadius: 8,
  padding: 16,
  width: 360,
  maxWidth: "90vw",
};
const rowStyleBtn = {
  background: "black",
  borderRadius: "5px",
  cursor: "pointer",
  color: "#ffff",
  padding: "5px 20px",
};
const inputStyle = {
  width: "100%",
  padding: 10,
  borderRadius: 6,
  border: "1px solid #ccc",
  marginTop: 8,
  marginBottom: 12,
};
const rowStyle = {
  display: "flex",
  gap: 8,
  justifyContent: "flex-end",
};
