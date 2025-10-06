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

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <div className={styles.navbarWrapper}>
      {/* Top slider */}
      <div className={styles.topSlider}>
        <p>₹20 NAMASTE Discount & Prepaid Offer</p>
      </div>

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
          <FiUser size={30} />
          <FiZap size={30} />
          <div className={styles.cartIcon}>
            <FiShoppingBag size={30} onClick={() => setShowCart(!showCart)} />
            <span className={styles.badge}>2</span>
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
              {openDropdown === "rudraksha" ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Rudraksha">
              <Link href="#">1 Mukhi</Link>
              <Link href="#">2 Mukhi</Link>
              <Link href="#">5 Mukhi</Link>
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
              {openDropdown === "jewellery" ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <div className={styles.dropdown} role="menu" aria-label="Jewellery">
              <Link href="#">Bracelets</Link>
              <Link href="#">Necklaces</Link>
              <Link href="#">Rings</Link>
            </div>
          </li>

          {/* Karungali (no submenu) */}
          <li>
            <Link href="#">Karungali</Link>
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
              <Link href="#">Amethyst</Link>
              <Link href="#">Tiger Eye</Link>
              <Link href="#">Clear Quartz</Link>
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
              <Link href="#">Festive</Link>
              <Link href="#">Corporate</Link>
            </div>
          </li>

          {/* Idols */}
          <li>
            <Link href="#">Idols</Link>
          </li>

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
              <Link href="#">FAQ</Link>
              <Link href="#">Contact</Link>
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
    </div>
  );
};

export default Navbar;
