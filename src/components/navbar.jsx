
import React from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar({ cartCount = 0 }) {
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

        .cc-topbar {
          background: #68775e;
          color: white;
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

        /* BRAND SECTION */

        .cc-navbar {
          background: #faf9f6;
          padding: 14px 15px;
          border-bottom: 1px solid #e9e7df;
          box-shadow: 0 3px 15px rgba(50,60,40,0.04);
        }

        .cc-brand {
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cc-brand-name {
          font-family: Georgia, serif;
          color: #59664f;
          font-size: 31px;
          letter-spacing: 1px;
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

        /* SEPARATE NAVIGATION SECTION */

        .cc-nav-section {
          background: #f0f0e9;
          border-bottom: 1px solid #e1e2d9;
          display: flex;
          align-items: center;
          width: 100%;
          min-width: 0;
          padding: 0 12px;
        }

        .cc-nav-links {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 25px;
          flex: 1;
          min-width: 0;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .cc-nav-links::-webkit-scrollbar {
          display: none;
        }

        .cc-nav-links a {
          text-decoration: none;
          color: #535b4d;
          font-size: 11px;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          padding: 15px 0;
          position: relative;
          white-space: nowrap;
          flex-shrink: 0;
          transition: 0.3s ease;
        }

        .cc-nav-links a::after {
          content: "";
          position: absolute;
          bottom: 7px;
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

        /* CART */

        .cc-cart-link {
          text-decoration: none;
          color: #59664f;
          border: 1px solid #d8ddcf;
          padding: 9px 13px;
          border-radius: 30px;
          font-size: 10px;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 7px;
          white-space: nowrap;
          flex-shrink: 0;
          margin-left: 12px;
          transition: 0.3s;
        }

        .cc-cart-link:hover {
          background: #68775e;
          color: white;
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

        /* TABLET */

        @media (max-width: 900px) {
          .cc-nav-links {
            gap: 20px;
          }

          .cc-nav-links a {
            font-size: 10px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .cc-topbar {
            font-size: 8px;
            letter-spacing: 1px;
            padding: 8px 5px;
          }

          .cc-navbar {
            padding: 11px 10px;
          }

          .cc-brand-name {
            font-size: 25px;
          }

          .cc-brand-tagline {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .cc-nav-section {
            padding: 0 9px;
          }

          .cc-nav-links {
            gap: 20px;
          }

          .cc-nav-links a {
            font-size: 10px;
            padding: 13px 0;
          }

          .cc-cart-link {
            font-size: 9px;
            padding: 7px 9px;
            gap: 5px;
            margin-left: 8px;
          }

          .cc-cart-count {
            width: 17px;
            height: 17px;
            font-size: 9px;
          }
        }

        @media (max-width: 360px) {
          .cc-nav-links {
            gap: 16px;
          }

          .cc-nav-links a {
            font-size: 9px;
          }
        }
      `}</style>

      <header className="cc-navbar-wrapper">

        {/* Announcement */}
        <div className="cc-topbar">
          <span>♡</span>
          Handmade with love
          <span>♡</span>
          Special creations just for you
        </div>

        {/* Separate Brand Section */}
        <div className="cc-navbar">
          <Link to="/" className="cc-brand">
            <div className="cc-brand-name">
              craft<span>.</span>corner<span>.08</span>
            </div>

            <div className="cc-brand-tagline">
              Little things, big happiness
            </div>
          </Link>
        </div>

        {/* Separate Single-Line Navigation */}
        <div className="cc-nav-section">

          <div className="cc-nav-links">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <Link to="/cart" className="cc-cart-link">
            <span>♡</span>
            CART
            <span className="cc-cart-count">
              {cartCount}
            </span>
          </Link>

        </div>
      </header>
    </>
  );
}

export default Navbar;
