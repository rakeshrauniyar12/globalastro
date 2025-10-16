import React, { useEffect, useState, useRef } from "react";
import styles from "./Cart.module.css";
import { MdDeleteOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { HiOutlineChevronRight } from "react-icons/hi";
import { API_Image, API_URL } from "@/app/congif";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";
import Address from "../address/Address";

const Cart = ({ onClose }) => {
  const router = useRouter();
  const { login, user } = useUser();
  const [visible, setVisible] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  console.log("Indi ", user);
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [showAddressPopup, setShowAddressPopup] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [address, setAddress] = useState({
    landmark: "",
    street: "",
    city: "",
    pincode: "",
    state: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Refs for auto-focus
  const emailInputRef = useRef(null);
  const otpInputRef = useRef(null);

  // Check if any popup is open
  const isPopupOpen =
    showEmailPopup || showOtpPopup || showAddressPopup || showOrderSummary;

  useEffect(() => {
    setVisible(true);
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  // Auto-focus effects for popups
  useEffect(() => {
    if (showEmailPopup && emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, [showEmailPopup]);

  useEffect(() => {
    if (showOtpPopup && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [showOtpPopup]);

  const total = cartItems.reduce(
    (sum, p) => sum + (p.price - p.price * (p.discount / 100)) * p.cartQuantity,
    0
  );
  const discount = cartItems.reduce(
    (sum, p) => sum + p.price * (p.discount / 100) * p.cartQuantity,
    0
  );
  const deliveryFee = total > 299 ? 0 : 40;

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onClose(), 400);
  };

  const updateQuantity = (index, change) => {
    const newItems = [...cartItems];
    const newQuantity = newItems[index].cartQuantity + change;

    if (newQuantity > newItems[index].quantity) {
      alert("Quantity exceeds available stock.");
      return;
    }

    if (newQuantity < 1) {
      removeItem(index);
      return;
    }

    newItems[index].cartQuantity = newQuantity;
    setCartItems(newItems);
    localStorage.setItem("cart", JSON.stringify(newItems));
  };

  const removeItem = (index) => {
    const newItems = cartItems.filter((_, i) => i !== index);
    setCartItems(newItems);
    localStorage.setItem("cart", JSON.stringify(newItems));
  };

  // Checkout Flow Functions
  const handleCheckout = () => {
    if (!user) {
      setShowEmailPopup(true);
    } else {
      checkUserAddress();
    }
  };

  const handleRegister = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    setIsLoading(true);
    try {
      // Example API call (uncomment and adjust as needed)
      // const response = await fetch(`${API_URL}/user.php?path=login-email`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email }),
      // });
      // const data = await response.json();

      // Move to OTP step regardless for this flow
      const res = await fetch(
        `https://shrilsastrovastulinks.com/backend/send_otp.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      setShowEmailPopup(false);
      setShowOtpPopup(true);
    } catch (error) {
      alert("Error sending OTP. Please try again.");
    } finally {
      setIsLoading(false);
      // Refocus if email popup still open
      if (showEmailPopup && emailInputRef.current) {
        setTimeout(() => emailInputRef.current?.focus(), 0);
      }
    }
  };

  const validateOtp = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    setIsLoading(true);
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
      setIsLoading(false);
    }
  };

  const saveAddress = async () => {
    if (
      !address.street ||
      !address.city ||
      !address.pincode ||
      !address.state
    ) {
      alert("Please fill all required address fields");
      return;
    }

    setIsLoading(true);
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Login required");
        setIsLoading(false);
        return;
      }

      const payload = {
        userId: Number(userId),
        landmark: address.landmark?.trim() || "",
        street: String(address.street || "").trim(),
        city: String(address.city || "").trim(),
        pincode: String(address.pincode || "").trim(),
        state: String(address.state || "").trim(),
      };

      const response = await fetch(`${API_URL}/address.php?path=addresses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (data.status === 201) {
        setShowAddressPopup(false);
        setShowOrderSummary(true);
      } else {
        alert(data.error || "Failed to save address");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error saving address. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const checkUserAddress = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setShowAddressPopup(true);
      return;
    }

    try {
      // Use POST to send payload; GET bodies are not supported
      const response = await fetch(
        `${API_URL}/address.php?path=addresses/search`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: Number(userId) }),
        }
      );

      const data = await response.json();

      if (data.status === 200 && data.data && data.data.length > 0) {
        const userAddress = data.data[0];
        setAddress({
          id: userAddress.id,
          landmark: userAddress.landmark || "",
          street: userAddress.street || "",
          city: userAddress.city || "",
          pincode: userAddress.pincode || "",
          state: userAddress.state || "",
        });
        setShowAddressPopup(false);
        setShowOrderSummary(true);
      } else {
        setShowAddressPopup(true);
      }
    } catch (error) {
      console.error("Error fetching addresses:", error);
      setShowAddressPopup(true);
    }
  };

  const handleEditAddress = () => {
    setShowOrderSummary(false);
    setShowAddressPopup(true);
  };

  const placeOrder = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    setIsLoading(true);
    try {
      let obj = {
        items: cartItems,
        paymentType: paymentMethod,
        totalPrice: total + deliveryFee,
        user_id: user?.id,
        addressId: address?.id,
        status: "pending",
        transactionId: "",
        paymentStatus: "paid",
        discountPrice: discount,
      };

      // const token = localStorage.getItem("userToken");
      const response = await fetch(`${API_URL}/order.php?path=createorder`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
      });

      const data = await response.json();
      console.log("Data error", data);
      if (data?.data) {
        alert("Order placed successfully!");
        localStorage.removeItem("cart");
        setShowOrderSummary(false);
        router.push("/");
      } else {
        alert(data.message || "Failed to place order. Please try again.");
      }
    } catch (error) {
      console.log("Eror", error);
      alert("Error placing order. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Popup Components with proper event handling
  const EmailPopup = () => (
    <div
      className={styles.popupOverlay}
      onClick={() => setShowEmailPopup(false)}
    >
      <div
        className={styles.popup}
        style={{ background: "#2e2a39", color: "#fff" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Register to Continue</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRegister();
          }}
        >
          <input
            ref={emailInputRef}
            autoFocus
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.inputField}
          />
          <button
            type="submit"
            className={styles.popupButton}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );

  const OtpPopup = () => (
    <div className={styles.popupOverlay} onClick={() => setShowOtpPopup(false)}>
      <div
        className={styles.popup}
        style={{ background: "#2e2a39", color: "#fff" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Validate OTP</h3>
        <p>OTP sent to {email}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            validateOtp();
          }}
        >
          <input
            ref={otpInputRef}
            autoFocus
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className={styles.inputField}
            maxLength={6}
          />
          <button
            type="submit"
            className={styles.popupButton}
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Validate OTP"}
          </button>
        </form>
      </div>
    </div>
  );

  const OrderSummaryPopup = () => (
    <div
      className={styles.popupOverlay}
      onClick={() => setShowOrderSummary(false)}
    >
      <div
        className={styles.popup}
        style={{
          background: "#2e2a39",
          color: "#fff",
          maxWidth: "500px",
          maxHeight: "80vh",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Order Summary</h3>

        {/* Items List */}
        <div className={styles.orderItems}>
          {cartItems.map((item, idx) => (
            <div key={idx} className={styles.orderItem}>
              <img src={`${API_Image}/${item.thumbnail}`} alt={item.title} />
              <div>
                <p className={styles.productName}>{item.title}</p>
                <p>Qty: {item.cartQuantity}</p>
                <p className={styles.price}>
                  ₹{Math.ceil(item.price - item.price * (item.discount / 100))}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Address Section */}
        <div className={styles.addressSection}>
          <h4>Delivery Address</h4>
          <p>{address.street}</p>
          {address.landmark && <p>{address.landmark}</p>}
          <p>
            {address.city}, {address.state} - {address.pincode}
          </p>
          <button onClick={handleEditAddress} className={styles.editButton}>
            Edit Address
          </button>
        </div>

        {/* Summary Table */}
        <div className={styles.summaryTable}>
          <div className={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Delivery Fee:</span>
            <span>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Discount:</span>
            <span>-₹{discount.toFixed(2)}</span>
          </div>
          <div
            className={styles.summaryRow}
            style={{
              fontWeight: "bold",
              borderTop: "1px solid #fff",
              fontSize: "18px",
            }}
          >
            <span>Total:</span>
            <span>₹{(total + deliveryFee).toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className={styles.paymentMethods}>
          <h4>Payment Method</h4>
          <label className={styles.paymentOption}>
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
          <label className={styles.paymentOption}>
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI Payment
          </label>
        </div>

        <button
          onClick={placeOrder}
          className={styles.popupButton}
          disabled={isLoading}
        >
          {isLoading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`${styles.cartOverlay} ${!visible ? styles.hide : ""} ${
          isPopupOpen ? styles.withPopup : ""
        }`}
        onClick={isPopupOpen ? undefined : handleClose}
      >
        <div
          className={`${styles.cartPanel} ${visible ? styles.show : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.cartHeader}>
            <h2>Your cart</h2>
            <span className={styles.closeBtn} onClick={handleClose}>
              <IoClose />
            </span>
          </div>

          <div className={styles.cartItems}>
            {cartItems.length === 0 ? (
              <div className={styles.emptyCart}>Your cart is empty</div>
            ) : (
              cartItems.map((p, idx) => (
                <div key={p.id || idx} className={styles.cartItem}>
                  <img
                    src={`${API_Image}/${p.thumbnail}`}
                    alt={p?.title}
                    className={styles.productImg}
                  />
                  <div className={styles.productInfo}>
                    <div className={styles.productName}>{p?.title}</div>
                    <div className={styles.priceSection}>
                      <span className={styles.price}>
                        ₹{Math.ceil(p?.price - p?.price * (p?.discount / 100))}
                      </span>
                      <span className={styles.oldPrice}>₹{p?.price}</span>
                    </div>
                    <div className={styles.qtyControls}>
                      <div className={styles.qtyBox}>
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, -1)}
                          disabled={p.cartQuantity <= 1}
                        >
                          <FaMinus />
                        </button>
                        <span>{p?.cartQuantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, 1)}
                          disabled={p.cartQuantity >= p.quantity}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      <span
                        className={styles.deleteBtn}
                        onClick={() => removeItem(idx)}
                      >
                        <MdDeleteOutline />
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className={styles.cartFooter}>
              <div className={styles.deliveryInfo}>
                {total < 299 ? (
                  <>Add ₹{(299 - total).toFixed(2)} more for free delivery</>
                ) : (
                  <>You qualify for free delivery!</>
                )}
              </div>

              <button className={styles.checkoutBtn} onClick={handleCheckout}>
                <div>
                  Checkout - ₹ {total.toFixed(2)}
                  {deliveryFee > 0 && (
                    <div style={{ fontSize: "12px", fontWeight: "normal" }}>
                      + ₹{deliveryFee} delivery
                    </div>
                  )}
                </div>
                <HiOutlineChevronRight color="white" size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Popups */}
      </div>

      {showEmailPopup && <EmailPopup />}
      {showOtpPopup && <OtpPopup />}
      {showAddressPopup && (
        <Address
          address={address}
          setAddress={setAddress}
          isLoading={isLoading}
          setShowAddressPopup={() => setShowAddressPopup(false)}
          saveAddress={saveAddress}
          styles={styles}
        />
      )}
      {showOrderSummary && <OrderSummaryPopup />}
    </>
  );
};

export default Cart;
