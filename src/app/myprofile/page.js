"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import { useUser } from "../components/context/UserContext";
import { API_URL } from "../congif";

const Page = () => {
  const { user, setUser, logout } = useUser();
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [updateUser, setUpdateUser] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    email: "",
  });
  useEffect(() => {
    if (user) {
      setUpdateUser({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phoneNumber: user.phoneNumber || "",
        email: user.email || "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [user]);
  const [orders, setOrders] = useState([]);
  // Example: Update user profile in Next.js

  async function updateUserProfile(e) {
    e.preventDefault();
    if (updateUser.password !== updateUser.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("srpUserid");
    let updatedData = {
      userId: user?.id,
      firstName: updateUser.firstName,
      lastName: updateUser.lastName,
      phoneNumber: updateUser.phoneNumber,
      password: updateUser.password,
    };
    try {
      const response = await fetch(`${API_URL}/user.php?path=profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Send Bearer token here
        },
        body: JSON.stringify(updatedData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }
      setLoading(false);
      return data;
    } catch (error) {
      console.error("Error updating profile:", error);
      setLoading(false);
      return { ok: false, message: error.message };
    }
  }

  // ✅ Fetch user data & orders
  useEffect(() => {
    // Example: Fetch orders
    const demoOrders = [
      {
        id: "ORD123",
        date: "2025-10-01",
        items: [
          { id: 1, title: "Gold Bracelet", price: 1200 },
          { id: 2, title: "Silver Chain", price: 850 },
        ],
      },
      {
        id: "ORD124",
        date: "2025-10-04",
        items: [{ id: 1, title: "Rudraksha Mala", price: 999 }],
      },
    ];
    setOrders(demoOrders);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabButtons}>
        <button
          className={activeTab === "profile" ? styles.active : ""}
          onClick={() => setActiveTab("profile")}
        >
          My Profile
        </button>
        <button
          className={activeTab === "orders" ? styles.active : ""}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </button>
      </div>

      {/* ✅ Profile Section */}
      {activeTab === "profile" && (
        <form className={styles.form} onSubmit={updateUserProfile}>
          <div className={styles.inputGroup}>
            <label>First Name</label>
            <input
              name="firstName"
              value={updateUser.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Last Name</label>
            <input
              name="lastName"
              value={updateUser.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Phone Number</label>
            <input
              name="phoneNumber"
              value={updateUser.phoneNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Email</label>
            <input name="email" value={updateUser.email} readOnly />
          </div>

          <div className={styles.inputGroup}>
            <label>New Password</label>
            <input
              type="password"
              name="password"
              value={updateUser.password}
              onChange={handleChange}
              placeholder="Leave blank to keep old password"
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={updateUser.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      )}
      {activeTab === "profile" && (
        <button className={styles.submitBtn1} onClick={() => logout()}>
          Logout
        </button>
      )}
      {/* ✅ Orders Section */}
      {activeTab === "orders" && (
        <div className={styles.ordersSection}>
          {orders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className={styles.orderCard}>
                <h3>Order ID: {order.id}</h3>
                <p>Date: {order.date}</p>
                <div className={styles.itemsGrid}>
                  {order.items.map((item) => (
                    <div key={item.id} className={styles.itemBox}>
                      <p>{item.title}</p>
                      <span>₹{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Page;
