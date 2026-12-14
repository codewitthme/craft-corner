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
        .cc-footer {
          background: linear-gradient(180deg, #354536 0%, #2a372b 100%);
          color: #f5f1e8;
          padding: 64px 7% 28px;
          margin-top: 64px;
          font-family: inherit;
        }
        .cc-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 48px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .cc-brand-title {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin: 0 0 16px;
          color: #f5f1e8;
        }
        .cc-brand-desc {
          color: #d5ddcf;
          line-height: 1.75;
          font-size: 14px;
          margin: 0 0 20px;
          max-width: 300px;
        }
        .cc-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(198, 211, 184, 0.12);
          border: 1px solid rgba(198, 211, 184, 0.25);
          color: #c6d3b8;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 12.5px;
          letter-spacing: 0.4px;
        }
        .cc-col-heading {
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 1.8px;
          color: #c6d3b8;
          margin: 0 0 20px;
          font-weight: 600;
        }
        .cc-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .cc-link-list li {
          margin-bottom: 12px;
        }
        .cc-link {
          color: #e4eae0;
          text-decoration: none;
          font-size: 14px;
          display: inline-block;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .cc-link:hover {
          color: #ffffff;
          transform: translateX(4px);
        }
        .cc-contact-text {
          color: #d5ddcf;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 16px;
        }
        .cc-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #e4eae0;
          font-size: 14px;
          margin-bottom: 12px;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cc-contact-item:hover {
          color: #c6d3b8;
        }
        .cc-cta-btn {
          display: inline-block;
          margin-top: 8px;
          padding: 10px 18px;
          background-color: #c6d3b8;
          color: #263327;
          font-weight: 600;
          font-size: 13px;
          border-radius: 6px;
          text-decoration: none;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .cc-cta-btn:hover {
          background-color: #f5f1e8;
          transform: translateY(-1px);
        }
        .cc-bottom {
          max-width: 1200px;
          margin: 48px auto 0;
          padding-top: 22px;
          border-top: 1px solid rgba(198, 211, 184, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 13px;
          color: #b8c4b0;
        }
        @media (max-width: 900px) {
          .cc-footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 36px;
          }
        }
        @media (max-width: 560px) {
          .cc-footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .cc-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <div className="cc-footer-grid">
        {/* Brand Column */}
        <div>
          <h2 className="cc-brand-title">
            craft.corner.08<span style={{ color: "#c6d3b8" }}>.</span>
          </h2>
          <p className="cc-brand-desc">
            Handmade with love, created with passion. Bringing thoughtful,
            handcrafted pieces of happiness into your everyday life.
          </p>
          <span className="cc-badge">✦ Handcrafted in India with ♡</span>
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

        {/* Contact & Custom Orders */}
        <div>
          <h3 className="cc-col-heading">Get In Touch</h3>
          <p className="cc-contact-text">
            Looking for a custom color, gift wrap, or personalized piece? We’d
            love to craft it for you.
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

      {/* Bottom Bar */}
      <div className="cc-bottom">
        <span>© 2026 craft.corner.08. All rights reserved.</span>
        <span>Crafted slowly &amp; thoughtfully ♡</span>
      </div>
    </footer>
  );
}

export default Footer;