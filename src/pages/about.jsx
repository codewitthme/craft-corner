
import React from "react";
import { Link } from "react-router-dom";

import logo from "../assets/logo.jpeg";
import flower1 from "../assets/flower1.jpeg";
import e1 from "../assets/e1.jpeg";
import k1 from "../assets/k1.jpeg";

export default function About() {
  return (
    <div className="about-page">

      <style>{`
        .about-page {
          background: #faf8f4;
          color: #3d493c;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .about-page * {
          box-sizing: border-box;
        }

        /* HERO */

        .about-hero {
          min-height: 460px;
          padding: 70px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          background: #eef0e8;
        }

        .about-tag {
          color: #829078;
          letter-spacing: 3px;
          font-size: 12px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .about-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 5vw, 60px);
          line-height: 1.15;
          font-weight: 500;
          margin: 18px 0;
        }

        .about-hero h1 span {
          color: #89977c;
          font-style: italic;
        }

        .about-hero p {
          color: #73766c;
          line-height: 1.9;
          font-size: 15px;
          max-width: 500px;
        }

        .about-btn {
          display: inline-block;
          margin-top: 22px;
          padding: 14px 28px;
          background: #78866d;
          color: white;
          text-decoration: none;
          border-radius: 4px;
          font-size: 13px;
          letter-spacing: 1px;
          transition: .3s;
        }

        .about-btn:hover {
          background: #53634d;
          transform: translateY(-3px);
        }

        /* PERFECT CIRCULAR LOGO */

        .about-logo-wrapper {
          width: 340px;
          height: 340px;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          border: 3px solid #879477;
          padding: 10px;
          background: #faf8f4;
          box-shadow:
            0 0 0 7px #eef0e8,
            0 0 0 10px #c5cbb9,
            0 18px 40px #00000016;
          display: flex;
          align-items: center;
          justify-content: center;
          justify-self: center;
          overflow: hidden;
          transition: .4s;
        }

        .about-logo-wrapper:hover {
          transform: scale(1.04);
        }

        .about-logo-wrapper img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          border-radius: 50%;
          padding: 0;
        }

        /* STORY */

        .about-story {
          padding: 85px 10%;
          text-align: center;
          max-width: 950px;
          margin: auto;
        }

        .about-story h2,
        .about-products h2,
        .about-values h2 {
          font-family: Georgia, serif;
          font-size: 38px;
          font-weight: 500;
          margin: 15px 0 22px;
        }

        .about-story p {
          color: #77786f;
          line-height: 2;
          font-size: 15px;
        }

        /* PRODUCTS */

        .about-products {
          padding: 75px 8%;
          background: #f0eee7;
          text-align: center;
        }

        .about-product-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          margin-top: 40px;
        }

        .about-product-card {
          background: #faf8f4;
          padding: 15px;
          border-radius: 8px;
          transition: .3s;
          min-width: 0;
        }

        .about-product-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 28px #00000010;
        }

        /* FULL IMAGE VISIBLE */

        .product-image-box {
          width: 100%;
          height: 280px;
          background: #f4f1ea;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-image-box img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
          padding: 8px;
          transition: .4s;
        }

        .about-product-card:hover .product-image-box img {
          transform: scale(1.04);
        }

        .about-product-card h3 {
          font-family: Georgia, serif;
          font-size: 22px;
          font-weight: 500;
          margin: 18px 0 8px;
        }

        .about-product-card p {
          color: #858579;
          font-size: 13px;
          line-height: 1.7;
          padding: 0 8px 10px;
        }

        /* VALUES */

        .about-values {
          padding: 85px 8%;
          text-align: center;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          margin-top: 40px;
        }

        .value-card {
          padding: 35px 22px;
          background: white;
          border: 1px solid #eeece5;
          border-radius: 8px;
          transition: .3s;
        }

        .value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px #0000000c;
        }

        .value-icon {
          font-size: 30px;
          margin-bottom: 15px;
          color: #879477;
        }

        .value-card h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 500;
        }

        .value-card p {
          color: #818177;
          line-height: 1.8;
          font-size: 13px;
        }

        /* CTA */

        .about-cta {
          padding: 70px 20px;
          text-align: center;
          background: #78866d;
          color: white;
        }

        .about-cta h2 {
          font-family: Georgia, serif;
          font-size: 38px;
          font-weight: 500;
          margin-bottom: 12px;
        }

        .about-cta p {
          color: #edf0e8;
          font-size: 14px;
          line-height: 1.8;
        }

        .about-cta .about-btn {
          background: #faf8f4;
          color: #53634d;
        }

        .about-cta .about-btn:hover {
          background: white;
        }

        /* RESPONSIVE */

        @media (max-width: 750px) {
          .about-hero {
            grid-template-columns: 1fr;
            padding: 55px 7%;
            gap: 40px;
            text-align: center;
          }

          .about-hero p {
            margin: auto;
          }

          .about-logo-wrapper {
            width: 260px;
            height: 260px;
          }

          .about-product-grid,
          .values-grid {
            grid-template-columns: 1fr;
          }

          .about-story,
          .about-products,
          .about-values {
            padding: 60px 7%;
          }

          .about-story h2,
          .about-products h2,
          .about-values h2,
          .about-cta h2 {
            font-size: 31px;
          }

          .product-image-box {
            height: 300px;
          }
        }

        @media (max-width: 380px) {
          .about-logo-wrapper {
            width: 220px;
            height: 220px;
          }

          .about-hero h1 {
            font-size: 36px;
          }

          .product-image-box {
            height: 260px;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section className="about-hero">
        <div>
          <span className="about-tag">
            WELCOME TO CRAFT CORNER
          </span>

          <h1>
            Little Things,
            <br />
            Made with <span>Love.</span>
          </h1>

          <p>
            Welcome to Craft Corner, where creativity meets
            beautiful handmade details. We believe every little
            creation has a story, a feeling and a special touch
            behind it.
          </p>

          <Link to="/products" className="about-btn">
            EXPLORE OUR COLLECTION
          </Link>
        </div>

        <div className="about-logo-wrapper">
          <img src={logo} alt="Craft Corner Logo" />
        </div>
      </section>

      {/* OUR STORY */}

      <section className="about-story">
        <span className="about-tag">OUR STORY</span>

        <h2>A Little Creativity, A Lot of Love</h2>

        <p>
          Craft Corner is a creative space dedicated to handmade
          products and thoughtful designs. From beautiful flower
          arrangements to charming earrings, keychains and unique
          resin creations, every product is selected and created
          with attention to detail.
        </p>

        <p>
          Our aim is to make everyday moments more special with
          products that feel personal, meaningful and beautiful.
          We love turning simple ideas into little pieces of art
          that you can gift, collect or keep for yourself.
        </p>
      </section>

      {/* PRODUCTS */}

      <section className="about-products">
        <span className="about-tag">
          MADE TO MAKE YOU SMILE
        </span>

        <h2>What You'll Find Here</h2>

        <div className="about-product-grid">

          <div className="about-product-card">
            <div className="product-image-box">
              <img src={flower1} alt="Handmade flowers" />
            </div>
            <h3>Flowers</h3>
            <p>
              Beautiful floral creations for your special moments.
            </p>
          </div>

          <div className="about-product-card">
            <div className="product-image-box">
              <img src={e1} alt="Handmade earrings" />
            </div>
            <h3>Earrings</h3>
            <p>
              Lovely accessories that add charm to your style.
            </p>
          </div>

          <div className="about-product-card">
            <div className="product-image-box">
              <img src={k1} alt="Handmade keychains" />
            </div>
            <h3>Keychains</h3>
            <p>
              Little personalized details to carry everywhere.
            </p>
          </div>

        </div>
      </section>

      {/* VALUES */}

      <section className="about-values">
        <span className="about-tag">WHY CRAFT CORNER</span>

        <h2>What Makes Us Special</h2>

        <div className="values-grid">

          <div className="value-card">
            <div className="value-icon">♡</div>
            <h3>Handmade with Love</h3>
            <p>
              Every creation is handled with care and attention
              to the little details.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">✿</div>
            <h3>Creative Designs</h3>
            <p>
              Unique and thoughtful designs to make your
              collection feel special.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">✧</div>
            <h3>Special for You</h3>
            <p>
              Beautiful little finds for gifting, styling
              and making memories.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="about-cta">
        <h2>Find Something You'll Love</h2>

        <p>
          Explore our handmade collection and make your
          everyday moments a little more beautiful.
        </p>

        <Link to="/products" className="about-btn">
          SHOP NOW
        </Link>
      </section>

    </div>
  );
}
