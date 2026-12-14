
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar({ cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Flowers", path: "/flowers" },
    { name: "Earrings", path: "/earrings" },
    { name: "Keychains", path: "/keychains" },
    { name: "Resin", path: "/resin" },
    { name: "Clay Art", path: "/clayart" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        .cc-navbar-wrapper {
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 1000;
          font-family: Arial, sans-serif;
        }

        /* Announcement Bar */

        .cc-topbar {
          background: #68775e;
          color: #fff;
          text-align: center;
          padding: 9px 12px;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .cc-topbar span {
          color: #e8dfc9;
          margin: 0 7px;
        }

        /* Main Navbar */

        .cc-navbar {
          background: #faf9f6;
          min-height: 105px;
          padding: 15px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #e9e7df;
          box-shadow: 0 3px 15px rgba(50,60,40,0.04);
        }

        /* Logo */

        .cc-brand {
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 175px;
        }

        .cc-brand-name {
          font-family: Georgia, serif;
          color: #59664f;
          font-size: 31px;
          letter-spacing: 1px;
          font-weight: normal;
          line-height: 1.2;
        }

        .cc-brand-name span {
          color: #a3a98d;
          font-style: italic;
        }

        .cc-brand-tagline {
          color: #9a998b;
          font-size: 8px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-top: 6px;
        }

        /* Navigation */

        .cc-nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 19px;
          flex: 1;
        }

        .cc-nav-links a {
          text-decoration: none;
          color: #535b4d;
          font-size: 11px;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          padding: 10px 0;
          position: relative;
          white-space: nowrap;
          transition: 0.3s ease;
        }

        .cc-nav-links a::after {
          content: "";
          position: absolute;
          bottom: 2px;
          left: 50%;
          width: 0;
          height: 1px;
          background: #849274;
          transform: translateX(-50%);
          transition: 0.3s ease;
        }

        .cc-nav-links a:hover,
        .cc-nav-links a.active {
          color: #899779;
        }

        .cc-nav-links a:hover::after,
        .cc-nav-links a.active::after {
          width: 100%;
        }

        /* Cart */

        .cc-cart-link {
          text-decoration: none;
          color: #59664f;
          border: 1px solid #d8ddcf;
          padding: 11px 16px;
          border-radius: 30px;
          font-size: 11px;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 9px;
          white-space: nowrap;
          transition: 0.3s;
        }

        .cc-cart-link:hover {
          background: #68775e;
          color: white;
          border-color: #68775e;
        }

        .cc-cart-count {
          background: #849274;
          color: white;
          width: 19px;
          height: 19px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
        }

        /* Mobile Button */

        .cc-menu-btn {
          display: none;
          border: none;
          background: transparent;
          color: #59664f;
          font-size: 27px;
          cursor: pointer;
        }

        /* Responsive */

        @media (max-width: 1150px) {
          .cc-navbar {
            padding: 15px 3%;
            gap: 15px;
          }

          .cc-nav-links {
            gap: 12px;
          }

          .cc-nav-links a {
            font-size: 10px;
          }

          .cc-brand {
            min-width: 145px;
          }

          .cc-brand-name {
            font-size: 26px;
          }
        }

        @media (max-width: 900px) {
          .cc-navbar {
            min-height: 85px;
            padding: 13px 22px;
          }

          .cc-menu-btn {
            display: block;
          }

          .cc-nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #faf9f6;
            flex-direction: column;
            gap: 0;
            padding: 12px 20px 22px;
            border-top: 1px solid #e9e7df;
            box-shadow: 0 10px 20px rgba(0,0,0,0.08);
          }

          .cc-nav-links.open {
            display: flex;
          }

          .cc-nav-links a {
            width: 100%;
            text-align: center;
            padding: 13px;
            font-size: 12px;
            border-bottom: 1px solid #eeede7;
          }

          .cc-nav-links a::after {
            display: none;
          }

          .cc-nav-links a.active {
            background: #eef1e9;
          }

          .cc-cart-link {
            padding: 9px 12px;
          }
        }

        @media (max-width: 480px) {
          .cc-topbar {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .cc-navbar {
            padding: 12px 14px;
            gap: 8px;
          }

          .cc-brand {
            min-width: auto;
          }

          .cc-brand-name {
            font-size: 23px;
          }

          .cc-brand-tagline {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .cc-cart-link {
            font-size: 9px;
            padding: 8px 10px;
            gap: 5px;
          }

          .cc-menu-btn {
            font-size: 24px;
          }
        }
      `}</style>

      <header className="cc-navbar-wrapper">

        {/* Top Announcement */}
        <div className="cc-topbar">
          <span>♡</span>
          Handmade with love
          <span>♡</span>
          Special creations just for you
        </div>

        {/* Main Navigation */}
        <nav className="cc-navbar">

          {/* Brand Logo */}
          <Link
            to="/"
            className="cc-brand"
            onClick={closeMenu}
          >
            <div className="cc-brand-name">
              craft<span>.</span>corner<span>.08</span>
            </div>

            <div className="cc-brand-tagline">
              Little things, big happiness
            </div>
          </Link>

          {/* Mobile Menu */}
          <button
            className="cc-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "×" : "☰"}
          </button>

          {/* Navigation Links */}
          <div
            className={`cc-nav-links ${menuOpen ? "open" : ""}`}
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            className="cc-cart-link"
            onClick={closeMenu}
          >
            <span>♡</span>
            CART
            <span className="cc-cart-count">
              {cartCount}
            </span>
          </Link>

        </nav>
      </header>
    </>
  );
}

export default Navbar;
