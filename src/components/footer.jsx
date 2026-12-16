
import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Cart", path: "/cart" },
];

const CATEGORIES = [
  { name: "Handmade Flowers", path: "/flowers" },
  { name: "Artisan Earrings", path: "/earrings" },
  { name: "Resin Art", path: "/resin" },
  { name: "Custom Keychains", path: "/keychains" },
];

function Footer() {
  return (
    <footer className="cc-footer">
      <style>{`
        .cc-footer,
        .cc-footer * {
          box-sizing: border-box;
        }

        .cc-footer {
          width: 100%;
          background: linear-gradient(180deg, #354536 0%, #2a372b 100%);
          color: #f5f1e8;
          padding: 50px clamp(16px, 5vw, 7%) 22px;
          margin-top: 45px;
          font-family: inherit;
          overflow: hidden;
        }

        .cc-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: clamp(20px, 3vw, 42px);
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        .cc-footer-grid > div {
          min-width: 0;
        }

        .cc-brand-title {
          font-size: clamp(19px, 2vw, 26px);
          font-weight: 700;
          letter-spacing: 1px;
          margin: 0 0 13px;
          color: #f5f1e8;
          overflow-wrap: anywhere;
        }

        .cc-brand-desc {
          color: #d5ddcf;
          line-height: 1.65;
          font-size: 13px;
          margin: 0 0 15px;
          max-width: 300px;
        }

        .cc-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(198, 211, 184, 0.12);
          border: 1px solid rgba(198, 211, 184, 0.25);
          color: #c6d3b8;
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 11px;
          line-height: 1.4;
        }

        .cc-col-heading {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #c6d3b8;
          margin: 0 0 16px;
          font-weight: 600;
        }

        .cc-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .cc-link-list li {
          margin-bottom: 10px;
        }

        .cc-link {
          color: #e4eae0;
          text-decoration: none;
          font-size: 13px;
          display: inline-block;
          transition: color 0.2s ease;
          overflow-wrap: anywhere;
        }

        .cc-link:hover {
          color: #ffffff;
        }

        .cc-contact-text {
          color: #d5ddcf;
          font-size: 13px;
          line-height: 1.65;
          margin: 0 0 14px;
        }

        .cc-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: #e4eae0;
          font-size: 12px;
          margin-bottom: 10px;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .cc-cta-btn {
          display: inline-block;
          margin-top: 6px;
          padding: 9px 12px;
          background-color: #c6d3b8;
          color: #263327;
          font-weight: 600;
          font-size: 11px;
          border-radius: 6px;
          text-decoration: none;
          line-height: 1.4;
          text-align: center;
        }

        .cc-bottom {
          max-width: 1200px;
          width: 100%;
          margin: 35px auto 0;
          padding-top: 17px;
          border-top: 1px solid rgba(198, 211, 184, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 11px;
          color: #b8c4b0;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .cc-footer {
            padding: 38px 25px 20px;
          }

          .cc-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 25px;
          }
        }

        /* MOBILE */

        @media (max-width: 560px) {
          .cc-footer {
            padding: 32px 17px 18px;
            margin-top: 30px;
          }

          .cc-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 16px;
          }

          .cc-brand-title {
            font-size: 19px;
          }

          .cc-brand-desc {
            font-size: 11px;
            line-height: 1.55;
          }

          .cc-badge {
            font-size: 9px;
            padding: 5px 7px;
          }

          .cc-col-heading {
            font-size: 10px;
            letter-spacing: 1px;
            margin-bottom: 12px;
          }

          .cc-link-list li {
            margin-bottom: 8px;
          }

          .cc-link {
            font-size: 11px;
          }

          .cc-contact-text {
            font-size: 11px;
            line-height: 1.5;
          }

          .cc-contact-item {
            font-size: 10px;
            gap: 5px;
          }

          .cc-cta-btn {
            font-size: 10px;
            padding: 8px 9px;
          }

          .cc-bottom {
            margin-top: 25px;
            padding-top: 14px;
            flex-direction: column;
            text-align: center;
            gap: 7px;
            font-size: 10px;
          }
        }

        /* VERY SMALL MOBILE */

        @media (max-width: 350px) {
          .cc-footer {
            padding-left: 12px;
            padding-right: 12px;
          }

          .cc-footer-grid {
            gap: 20px 10px;
          }

          .cc-brand-title {
            font-size: 17px;
          }

          .cc-link {
            font-size: 10px;
          }
        }
      `}</style>

      <div className="cc-footer-grid">

        {/* Brand */}
        <div>
          <h2 className="cc-brand-title">
            craft.corner.08<span style={{ color: "#c6d3b8" }}>.</span>
          </h2>

          <p className="cc-brand-desc">
            Handmade with love, created with passion.
            Bringing thoughtful, handcrafted pieces of
            happiness into your everyday life.
          </p>

          <span className="cc-badge">
            ✦ Handcrafted in India with ♡
          </span>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="cc-col-heading">Explore</h3>

          <ul className="cc-link-list">
            {QUICK_LINKS.map(({ name, path }) => (
              <li key={name}>
                <Link to={path} className="cc-link">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="cc-col-heading">Collections</h3>

          <ul className="cc-link-list">
            {CATEGORIES.map(({ name, path }) => (
              <li key={name}>
                <Link to={path} className="cc-link">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="cc-col-heading">Get In Touch</h3>

          <p className="cc-contact-text">
            Looking for a custom color, gift wrap, or
            personalized piece? We'd love to craft it for you.
          </p>

          <a
            href="https://instagram.com/craft.corner.08"
            target="_blank"
            rel="noreferrer"
            className="cc-contact-item"
          >
            <span>📸</span> @craft.corner.08
          </a>

          <div className="cc-contact-item">
            <span>📍</span> Shipping across India
          </div>

          <Link to="/contact" className="cc-cta-btn">
            Request Custom Order
          </Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="cc-bottom">
        <span>© 2026 craft.corner.08. All rights reserved.</span>
        <span>Crafted slowly &amp; thoughtfully ♡</span>
      </div>
    </footer>
  );
}

export default Footer;
