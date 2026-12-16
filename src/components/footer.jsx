
import { Link } from "react-router-dom";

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
          padding: 38px clamp(18px, 6vw, 7%) 20px;
          margin-top: 40px;
          font-family: inherit;
          overflow: hidden;
        }

        .cc-footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 35px;
          max-width: 1000px;
          width: 100%;
          margin: 0 auto;
        }

        .cc-brand-title {
          font-size: clamp(20px, 2vw, 26px);
          font-weight: 700;
          letter-spacing: 1px;
          margin: 0 0 12px;
          color: #f5f1e8;
          overflow-wrap: anywhere;
        }

        .cc-brand-desc,
        .cc-contact-text {
          color: #d5ddcf;
          line-height: 1.65;
          font-size: 13px;
          margin: 0 0 15px;
          max-width: 340px;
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
        }

        .cc-col-heading {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #c6d3b8;
          margin: 0 0 15px;
          font-weight: 600;
        }

        .cc-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: #e4eae0;
          font-size: 12px;
          margin-bottom: 11px;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .cc-cta-btn {
          display: inline-block;
          margin-top: 6px;
          padding: 10px 15px;
          background-color: #c6d3b8;
          color: #263327;
          font-weight: 600;
          font-size: 11px;
          border-radius: 6px;
          text-decoration: none;
          text-align: center;
        }

        .cc-cta-btn:hover {
          background: #e0e8d6;
        }

        .cc-bottom {
          max-width: 1000px;
          width: 100%;
          margin: 30px auto 0;
          padding-top: 16px;
          border-top: 1px solid rgba(198, 211, 184, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 11px;
          color: #b8c4b0;
        }

        @media (max-width: 560px) {
          .cc-footer {
            padding: 28px 18px 17px;
            margin-top: 28px;
          }

          .cc-footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 20px 16px;
          }

          .cc-brand-title {
            font-size: 17px;
          }

          .cc-brand-desc,
          .cc-contact-text {
            font-size: 11px;
            line-height: 1.5;
          }

          .cc-badge {
            font-size: 9px;
            padding: 5px 7px;
          }

          .cc-col-heading {
            font-size: 10px;
            letter-spacing: 1px;
            margin-bottom: 11px;
          }

          .cc-contact-item {
            font-size: 10px;
            gap: 5px;
          }

          .cc-cta-btn {
            font-size: 9px;
            padding: 8px 9px;
          }

          .cc-bottom {
            margin-top: 22px;
            padding-top: 13px;
            flex-direction: column;
            text-align: center;
            gap: 7px;
            font-size: 10px;
          }
        }

        @media (max-width: 350px) {
          .cc-footer {
            padding-left: 12px;
            padding-right: 12px;
          }

          .cc-footer-grid {
            gap: 18px 10px;
          }

          .cc-brand-title {
            font-size: 15px;
          }

          .cc-cta-btn {
            font-size: 8px;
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

      <div className="cc-bottom">
        <span>© 2026 craft.corner.08. All rights reserved.</span>
        <span>Crafted slowly &amp; thoughtfully ♡</span>
      </div>
    </footer>
  );
}

export default Footer;
