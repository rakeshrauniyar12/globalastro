"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../../context/UserContext";
import { API_URL } from "@/app/congif";

export default function OtpModal({ email, onClose }) {
  const router = useRouter();
  const { setUser, login } = useUser() || {};
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const verifyOtp = async () => {
    console.log("Verifying OTP for:", email);
    setErr(null);

    if (!otp) {
      setErr("Please enter OTP");
      return;
    }

    if (otp.length !== 6) {
      setErr("OTP must be 6 digits");
      return;
    }

    console.log("otp", otp);
    setLoading(true);
    try {
      const response = await fetch(
        `https://shrilsastrovastulinks.com/backend/verify_otp.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp }),
          credentials: "include", // Important: Include cookies/session
        }
      );

      const data = await response.json();
      console.log("OTP Verification Response:", data);

      if (data.success) {
        const res = await fetch(
          `https://shrilsastrovastulinks.com/backend/api/user.php?path=register`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          }
        );
        const data = await res.json();
        console.log("Data", data);
        if (res.ok) {
          localStorage.setItem("userId", data.data.user_id);
          login(data.data.token);
          alert("Login Successful!");
          onClose();
        }
        // router.push("/dashboard"); // Redirect if needed
      } else {
        setErr(data.message || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error("OTP Verification Error:", error);
      setErr(error?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setErr(null);
    try {
      const response = await fetch(
        `https://shrilsastrovastulinks.com/backend/send_otp.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
          credentials: "include", // Important: Include cookies/session
        }
      );

      const data = await response.json();
      if (data.success) {
        alert("OTP resent successfully!");
      } else {
        setErr(data.message || "Failed to resend OTP");
      }
    } catch (error) {
      setErr("Failed to resend OTP");
    }
  };

  return (
    <div style={backdropStyle}>
      <div style={modalStyle}>
        <h3>Verify OTP</h3>
        <p>Enter OTP sent to {email}</p>

        <input
          type="text"
          placeholder="6-digit OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} // Only numbers
          style={inputStyle}
          disabled={loading}
        />

        {err && (
          <p style={{ color: "crimson", fontSize: "14px", margin: "10px 0" }}>
            {err}
          </p>
        )}

        <div style={buttonContainerStyle}>
          <button
            onClick={handleResendOtp}
            style={resendButtonStyle}
            disabled={loading}
          >
            Resend OTP
          </button>

          <div style={actionButtonsStyle}>
            <button
              onClick={onClose}
              style={secondaryButtonStyle}
              disabled={loading}
            >
              Close
            </button>
            <button
              onClick={verifyOtp}
              disabled={loading || otp.length !== 6}
              style={primaryButtonStyle}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Updated Styles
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
  borderRadius: "12px",
  padding: "24px",
  width: "400px",
  maxWidth: "90vw",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "2px solid #e1e5e9",
  marginTop: "8px",
  marginBottom: "12px",
  fontSize: "16px",
  textAlign: "center",
  letterSpacing: "8px",
  fontWeight: "bold",
};

const buttonContainerStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const actionButtonsStyle = {
  display: "flex",
  gap: "8px",
  justifyContent: "flex-end",
};

const primaryButtonStyle = {
  padding: "10px 20px",
  borderRadius: "6px",
  border: "none",
  background: "#000",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const secondaryButtonStyle = {
  padding: "10px 20px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  background: "white",
  color: "#333",
  cursor: "pointer",
};

const resendButtonStyle = {
  padding: "8px 16px",
  borderRadius: "6px",
  border: "1px solid #000",
  background: "transparent",
  color: "#000",
  cursor: "pointer",
  fontSize: "14px",
  alignSelf: "flex-start",
};
