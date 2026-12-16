
import React from "react";
import { Link } from "react-router-dom";

import flower1 from "../assets/flower1.jpeg";
import logo from "../assets/logo.jpeg";

const CATEGORIES = [
  {
    title: "Handmade Flowers",
    subtitle: "Blooms that never fade",
    path: "/flowers",
    icon: "❀",
  },
  {
    title: "Artisan Earrings",
    subtitle: "Lightweight everyday charm",
    path: "/earrings",
    icon: "✦",
  },
  {
    title: "Resin Art",
    subtitle: "Glossy floral & custom keepsakes",
    path: "/resin",
    icon: "✧",
  },
  {
    title: "Custom Keychains",
    subtitle: "Tiny keepsakes to carry",
    path: "/keychains",
    icon: "♡",
  },
];

export default function Home() {
  return (
    <div className="cc-home">
      <style>{`
        .cc-home {
          background: #faf8f3;
          color: #3e493c;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          overflow-x: hidden;
          width: 100%;
        }

        .cc-home * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .cc-hero {
          min-height: 640px;
          padding: 72px 8%;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 60px;
          background: radial-gradient(circle at top right, #e9ece2 0%, #f3f2eb 55%, #faf8f3 100%);
          position: relative;
        }

        .cc-hero-content {
          max-width: 540px;
        }

        .cc-eyebrow {
          display: inline-block;
          font-size: 11px;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: #78866d;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .cc-hero-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(44px, 5.5vw, 72px);
          line-height: 1.12;
          font-weight: 400;
          margin: 0 0 24px;
          color: #354536;
        }

        .cc-hero-title em {
          color: #78866d;
          font-style: italic;
        }

        .cc-hero-desc {
          font-size: 15px;
          line-height: 1.85;
          color: #6b7064;
          max-width: 440px;
          margin: 0 0 34px;
        }

        .cc-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
        }

        .cc-btn-primary {
          display: inline-block;
          background: #354536;
          color: #f5f1e8;
          padding: 15px 32px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          border-radius: 4px;
          transition: background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }

        .cc-btn-primary:hover {
          background: #53634d;
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(53, 69, 54, 0.16);
        }

        .cc-btn-secondary {
          display: inline-block;
          background: transparent;
          color: #354536;
          border: 1px solid #899579;
          padding: 14px 28px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          border-radius: 4px;
          transition: background 0.25s ease, color 0.25s ease;
        }

        .cc-btn-secondary:hover {
          background: #e9ece3;
        }

        /* HERO IMAGE */

        .cc-hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .cc-deco-ring {
          position: relative;
          width: 100%;
          max-width: 400px;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          padding: 14px;
          border: 1px dashed #9aa68c;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cc-hero-img-wrap {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(53, 69, 54, 0.1);
        }

        .cc-hero-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .cc-hero-img-wrap:hover img {
          transform: scale(1.04);
        }

        .cc-float-pill {
          position: absolute;
          bottom: 18px;
          left: -12px;
          background: #ffffff;
          color: #354536;
          padding: 10px 18px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.07);
          border: 1px solid #e4e8dc;
        }

        /* BRAND INTRO */

        .cc-intro {
          padding: 90px 8% 70px;
          text-align: center;
          max-width: 780px;
          margin: 0 auto;
        }

        .cc-section-title {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: clamp(30px, 4vw, 42px);
          color: #354536;
          margin: 0 0 18px;
        }

        .cc-intro p {
          color: #6b7064;
          font-size: 15px;
          line-height: 1.9;
          margin: 0;
        }

        /* CATEGORIES */

        .cc-categories {
          padding: 20px 8% 90px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .cc-cat-header {
          text-align: center;
          margin-bottom: 42px;
        }

        .cc-cat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .cc-cat-card {
          background: #ffffff;
          border: 1px solid #e6e9df;
          border-radius: 12px;
          padding: 34px 22px;
          text-align: center;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 0;
        }

        .cc-cat-card:hover {
          transform: translateY(-5px);
          border-color: #9aa68c;
          box-shadow: 0 14px 28px rgba(53, 69, 54, 0.08);
        }

        .cc-cat-icon {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: #f0f3eb;
          color: #53634d;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          margin-bottom: 18px;
        }

        .cc-cat-card h3 {
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 400;
          margin: 0 0 8px;
          color: #354536;
        }

        .cc-cat-card p {
          font-size: 13px;
          color: #7d8176;
          margin: 0 0 16px;
          line-height: 1.5;
        }

        .cc-cat-link {
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 700;
          color: #78866d;
          margin-top: auto;
        }

        /* HIGHLIGHTS */

        .cc-highlights {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #e9ece3;
          padding: 52px 8%;
          text-align: center;
          gap: 32px;
          border-top: 1px solid #dce1d4;
          border-bottom: 1px solid #dce1d4;
        }

        .cc-highlight-item {
          max-width: 280px;
          margin: 0 auto;
        }

        .cc-highlight-icon {
          font-size: 26px;
          color: #53634d;
          display: block;
          margin-bottom: 10px;
        }

        .cc-highlight-item h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: 400;
          margin: 0 0 8px;
          color: #354536;
        }

        .cc-highlight-item p {
          color: #6b7064;
          font-size: 13.5px;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA */

        .cc-cta-section {
          padding: 85px 8%;
        }

        .cc-cta-box {
          max-width: 960px;
          margin: 0 auto;
          background: #f0f2ea;
          border: 1px solid #dce1d4;
          border-radius: 16px;
          padding: 56px 32px;
          text-align: center;
        }

        .cc-cta-box p {
          color: #6b7064;
          font-size: 15px;
          max-width: 480px;
          margin: 0 auto 28px;
          line-height: 1.75;
        }

        /* TABLET */

        @media (max-width: 960px) {
          .cc-cat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cc-hero {
            gap: 35px;
            padding: 60px 5%;
          }
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .cc-hero {
            min-height: auto;
            grid-template-columns: 1fr;
            text-align: center;
            padding: 45px 20px 55px;
            gap: 35px;
          }

          .cc-hero-content {
            margin: 0 auto;
            width: 100%;
          }

          .cc-hero-desc {
            margin: 0 auto 25px;
          }

          .cc-hero-actions {
            justify-content: center;
          }

          .cc-deco-ring {
            max-width: 290px;
          }

          .cc-float-pill {
            left: 50%;
            transform: translateX(-50%);
            bottom: -14px;
            white-space: nowrap;
          }

          .cc-intro {
            padding: 60px 22px 45px;
          }

          .cc-categories {
            padding: 20px 20px 60px;
          }

          .cc-cat-header {
            margin-bottom: 28px;
          }

          .cc-highlights {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 42px 22px;
          }

          .cc-cta-section {
            padding: 55px 20px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 480px) {
          .cc-hero {
            padding: 38px 17px 52px;
            gap: 30px;
          }

          .cc-eyebrow {
            font-size: 9px;
            letter-spacing: 2px;
            margin-bottom: 12px;
          }

          .cc-hero-title {
            font-size: 37px;
            line-height: 1.15;
            margin-bottom: 16px;
          }

          .cc-hero-desc {
            font-size: 13px;
            line-height: 1.7;
            margin-bottom: 22px;
          }

          .cc-hero-actions {
            gap: 10px;
          }

          .cc-btn-primary,
          .cc-btn-secondary {
            padding: 13px 15px;
            font-size: 10px;
            letter-spacing: 1px;
          }

          .cc-deco-ring {
            max-width: 255px;
            padding: 9px;
          }

          .cc-float-pill {
            font-size: 10px;
            padding: 9px 13px;
          }

          .cc-intro {
            padding: 48px 18px 40px;
          }

          .cc-section-title {
            font-size: 27px;
            line-height: 1.25;
          }

          .cc-intro p {
            font-size: 13px;
            line-height: 1.8;
          }

          .cc-categories {
            padding: 15px 14px 48px;
          }

          .cc-cat-header {
            margin-bottom: 23px;
          }

          .cc-cat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .cc-cat-card {
            padding: 21px 9px;
            border-radius: 10px;
          }

          .cc-cat-icon {
            width: 43px;
            height: 43px;
            font-size: 19px;
            margin-bottom: 12px;
          }

          .cc-cat-card h3 {
            font-size: 14px;
            line-height: 1.35;
          }

          .cc-cat-card p {
            font-size: 10px;
            line-height: 1.5;
          }

          .cc-cat-link {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .cc-highlights {
            padding: 35px 20px;
            gap: 24px;
          }

          .cc-highlight-item h3 {
            font-size: 18px;
          }

          .cc-highlight-item p {
            font-size: 12px;
          }

          .cc-cta-section {
            padding: 42px 14px;
          }

          .cc-cta-box {
            padding: 34px 17px;
            border-radius: 12px;
          }

          .cc-cta-box p {
            font-size: 13px;
            line-height: 1.7;
            margin-bottom: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-home * {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="cc-hero">
        <div className="cc-hero-content">
          <span className="cc-eyebrow">
            A Little World of Creativity
          </span>

          <h1 className="cc-hero-title">
            Made with <br />
            <em>Love &amp; Care</em>
          </h1>

          <p className="cc-hero-desc">
            Thoughtfully handcrafted flowers, earrings, resin art, and keepsakes—made
            to bring warmth and happiness to your everyday moments.
          </p>

          <div className="cc-hero-actions">
            <Link to="/products" className="cc-btn-primary">
              Explore Shop →
            </Link>

            <Link to="/contact" className="cc-btn-secondary">
              Custom Orders
            </Link>
          </div>
        </div>

        <div className="cc-hero-visual">
          <div className="cc-deco-ring">
            <div className="cc-hero-img-wrap">
              <img src={logo} alt="Handmade Floral Creation" />
            </div>

            <div className="cc-float-pill">
              ✦ 100% Handcrafted in India
            </div>
          </div>
        </div>
      </section>

      {/* BRAND INTRO */}
      <section className="cc-intro">
        <span className="cc-eyebrow">
          Hello from craft.corner.08
        </span>

        <h2 className="cc-section-title">
          Little Things Big Happiness
        </h2>

        <p>
          Welcome to Craft Corner, a cozy studio where patience and creativity
          turn into keepsakes you can hold. From everlasting handmade blooms to
          custom resin creations, every piece is crafted slowly to celebrate
          your special moments.
        </p>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="cc-categories">
        <div className="cc-cat-header">
          <span className="cc-eyebrow">
            Curated Collections
          </span>

          <h2 className="cc-section-title">
            Shop by Category
          </h2>
        </div>

        <div className="cc-cat-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              to={cat.path}
              className="cc-cat-card"
            >
              <div className="cc-cat-icon">
                {cat.icon}
              </div>

              <h3>{cat.title}</h3>

              <p>{cat.subtitle}</p>

              <span className="cc-cat-link">
                Browse →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="cc-highlights">
        <div className="cc-highlight-item">
          <span className="cc-highlight-icon">♡</span>
          <h3>Made with Love</h3>
          <p>
            Carefully crafted by hand—never mass-produced.
          </p>
        </div>

        <div className="cc-highlight-item">
          <span className="cc-highlight-icon">✿</span>
          <h3>Unique &amp; Personal</h3>
          <p>
            Custom colors and designs tailored just for you.
          </p>
        </div>

        <div className="cc-highlight-item">
          <span className="cc-highlight-icon">✧</span>
          <h3>Ready to Gift</h3>
          <p>
            Thoughtful surprises packaged with care for loved ones.
          </p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="cc-cta-section">
        <div className="cc-cta-box">
          <span className="cc-eyebrow">
            Something Special Awaits
          </span>

          <h2 className="cc-section-title">
            Find Your Little Something ♡
          </h2>

          <p>
            Browse our latest handmade pieces or message us to create a custom
            gift for someone you love.
          </p>

          <Link to="/products" className="cc-btn-primary">
            Shop All Creations →
          </Link>
        </div>
      </section>
    </div>
  );
}
