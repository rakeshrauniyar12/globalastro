"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import {
  FiSearch,
  FiUser,
  FiZap,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { FaRocketchat } from "react-icons/fa";
import Cart from "../Cart/Cart";
import { useUser } from "../context/UserContext";
import LoginModal from "../auth/login/Login";
import OtpModal from "../auth/otp/Otp";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { user } = useUser();
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const [showLogin, setShowLogin] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };
  
  return (
    <div className={styles.navbarWrapper}>
      {/* Top slider */}
      {/* <div className={styles.topSlider}>
        <p>₹20 NAMASTE Discount & Prepaid Offer</p>
      </div> */}

      {/* Middle row (logo + icons) */}
      <div className={styles.middle}>
        <div className={styles.logo}>
          <Link href="/">
            <img className={styles.logoImage} src="/logo.jpg" alt="Logo" />
          </Link>
        </div>

        {/* Search (desktop inline) */}
        {showSearch && (
          <div className={styles.searchBoxDesktop}>
            <input type="text" placeholder="Search products..." />
          </div>
        )}

        <div className={styles.icons}>
          <FiSearch size={30} onClick={() => setShowSearch(!showSearch)} />
          {user ? (
            <FiUser
              size={30}
              onClick={() => {
                router.push("/myprofile");
              }}
            />
          ) : (
            <button
              className={styles.loginBtnNav}
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          )}
          {/* <FiZap size={30} /> */}
          <div className={styles.cartIcon}>
            <FiShoppingBag size={30} onClick={() => setShowCart(!showCart)} />
            {/* <span className={styles.badge}>2</span> */}
          </div>
          <div
            className={styles.hamburger}
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <FiX size={30} /> : <FiMenu size={30} />}
          </div>
        </div>
      </div>

      {showCart && <Cart onClose={() => setShowCart(false)} />}

      {/* Bottom nav links */}
      <div
        className={`${styles.bottomLinks} ${mobileMenu ? styles.showMenu : ""}`}
      >
        <ul>
          {/* Rudraksha */}
          <li
            className={`${styles.hasDropdown} ${
              openDropdown === "rudraksha" ? styles.open : ""
            }`}
          >
            <button
              onClick={() => toggleDropdown("rudraksha")}
              aria-expanded={openDropdown === "rudraksha"}
              aria-haspopup="true"
            >
              Rudraksha{" "}
              {openDropdown === "rudraksha" ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Rudraksha">
              <Link href="/product/rudraksha-bracelets">
                Rudraksha Bracelets
              </Link>
              <Link href="/product/rudraksha-malas">Rudraksha Malas</Link>
              <Link href="/product/nepali-rudraksha">Nepali Rudraksha</Link>
            </div>
          </li>

          {/* Spiritual Jewellery */}
          <li
            className={`${styles.hasDropdown} ${
              openDropdown === "jewellery" ? styles.open : ""
            }`}
          >
            <button
              onClick={() => toggleDropdown("jewellery")}
              aria-expanded={openDropdown === "jewellery"}
              aria-haspopup="true"
            >
              Spiritual Jewellery{" "}
              {openDropdown === "jewellery" ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Jewellery">
              <Link href="/product/spiritual-jewellery">
                Spiritual Bracelets
              </Link>
              <Link href="/product/spiritual-necklaces">
                Spiritual Necklaces
              </Link>
            </div>
          </li>

          {/* Karungali (no submenu) */}
          <li>
            <Link href="/product/karungali">Karungali</Link>
          </li>

          {/* Energy Stones */}
          <li
            className={`${styles.hasDropdown} ${
              openDropdown === "stones" ? styles.open : ""
            }`}
          >
            <button
              onClick={() => toggleDropdown("stones")}
              aria-expanded={openDropdown === "stones"}
              aria-haspopup="true"
            >
              Energy Stones{" "}
              {openDropdown === "stones" ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Stones">
              <Link href="/product/pyrite-wearables">Pyrite Wearables</Link>
              <Link href="/product/rose-quartz-wearables">
                Rose Quartz Wearables
              </Link>
              <Link href="/product/tiger-eye-wearables">
                Tiger Eye Wearables
              </Link>
              <Link href="/product/amethyst-wearables">Amethyst Wearables</Link>
              <Link href="/product/hematite-wearables">Hematite Wearables</Link>
            </div>
          </li>

          {/* Gift Hampers */}
          <li
            className={`${styles.hasDropdown} ${
              openDropdown === "gifts" ? styles.open : ""
            }`}
          >
            <button
              onClick={() => toggleDropdown("gifts")}
              aria-expanded={openDropdown === "gifts"}
              aria-haspopup="true"
            >
              Gift Hampers{" "}
              {openDropdown === "gifts" ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Gifts">
              <Link href="/product/diwali-celebration-hampers">
                Diwali Celebration Hampers
              </Link>
              <Link href="/product/rakhi-celebration-hampers">
                Rakhi Celebration Hampers
              </Link>
            </div>
          </li>

          {/* Idols */}
          {/* <li>
            <Link href="#">Idols</Link>
          </li> */}

          {/* Support */}
          <li
            className={`${styles.hasDropdown} ${
              openDropdown === "support" ? styles.open : ""
            }`}
          >
            <button
              onClick={() => toggleDropdown("support")}
              aria-expanded={openDropdown === "support"}
              aria-haspopup="true"
            >
              Support{" "}
              {openDropdown === "support" ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Support">
              <Link href="/trackorder">Track My Order</Link>
              <Link href="/contactus">Contact Us</Link>
            </div>
          </li>
        </ul>

        <div className={styles.chatText}>
          <FaRocketchat />
          <p>Chat with us</p>
        </div>
      </div>

      {/* Search Box (Mobile) */}
      {showSearch && (
        <div className={styles.searchBoxMobile}>
          <input type="text" placeholder="Search products..." />
        </div>
      )}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onOtpRequested={(email) => {
            setOtpEmail(email);
            setShowLogin(false);
            setShowOtp(true);
          }}
        />
      )}
      {showOtp && (
        <OtpModal email={otpEmail} onClose={() => setShowOtp(false)} />
      )}
    </div>
  );
};

export default Navbar;
