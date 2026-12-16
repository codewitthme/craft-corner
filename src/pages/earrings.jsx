
import React, { useState } from "react";

import e1 from "../assets/e1.jpeg";
import e2 from "../assets/e2.jpeg";
import e3 from "../assets/e3.jpeg";
import e4 from "../assets/e4.jpeg";
import e5 from "../assets/e5.jpeg";
import e6 from "../assets/e6.jpeg";
import e7 from "../assets/e7.jpeg";
import e8 from "../assets/e8.jpeg";
import e9 from "../assets/e9.jpeg";

const earrings = [
  {
    id: 4,
    name: "Pearl & Kundan Earrings",
    price: 199,
    image: e4,
    description: "Beautiful handmade earrings designed with love. Their cute and elegant look makes them perfect for everyday styling and special occasions."
  },
  {
    id: 5,
    name: "Elegant Designer Earrings",
    price: 249,
    image: e9,
    description: "Elegant designer earrings that add a stylish touch to your outfit. Perfect for haldi, celebrations and gifting."
  },
  {
    id: 6,
    name: "Kundan Earrings",
    price: 119,
    image: e3,
    description: "Adorable handmade earrings with a pretty aesthetic. A lovely addition to your jewellery collection."
  },
  {
    id: 16,
    name: "Traditional Beaded Earrings",
    price: 199,
    image: e1,
    description: "Inspired by traditional handcrafted earrings, these handmade earrings bring a fresh and delicate touch to your festive look."
  },
  {
    id: 17,
    name: "Kashmiri Inspired Earrings",
    price: 149,
    image: e5,
    description: "Stylish Kashmiri inspired earrings made for people who love unique and minimal accessories."
  },
  {
    id: 18,
    name: "Pair of Two Beautiful Earrings",
    price: 299,
    image: e6,
    description: "A beautiful pair of earrings that adds charm and elegance to your personal style."
  },
  {
    id: 19,
    name: "Trendy Resin Earrings",
    price: 229,
    image: e7,
    description: "Trendy handmade resin earrings that preserve your memories."
  },
  {
    id: 20,
    name: "Trending Resin Earrings",
    price: 299,
    image: e8,
    description: "Trendy handmade resin earrings that preserve your memories."
  },
  {
    id: 21,
    name: "Pearl & Kundan Earrings",
    price: 149,
    image: e2,
    description: "A special handmade creation made with care. A lovely choice for gifting or treating yourself."
  }
];

function Earrings({ addToCart }) {
  const [addedProduct, setAddedProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    if (addToCart) {
      addToCart({
        ...product,
        category: "Earrings"
      });
    }

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <div className="earring-boutique">

      <style>{`
        .earring-boutique {
          background: #f8f6f0;
          color: #344234;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          font-family: 'Trebuchet MS', Arial, sans-serif;
        }

        .earring-boutique * {
          box-sizing: border-box;
        }

        .earring-intro {
          padding: 65px 20px 45px;
          text-align: center;
          background: #f8f6f0;
        }

        .earring-intro-label {
          display: block;
          color: #849176;
          font-size: 10px;
          letter-spacing: 5px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .earring-intro h1 {
          font-family: Georgia, serif;
          font-size: clamp(36px, 5vw, 65px);
          font-weight: 400;
          margin: 0;
          line-height: 1.2;
        }

        .earring-intro h1 em {
          color: #899779;
          font-weight: 400;
        }

        .earring-intro p {
          max-width: 520px;
          margin: 20px auto 0;
          color: #85877d;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.9;
        }

        .earring-decoration {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          color: #899779;
          margin-top: 25px;
          font-size: 18px;
        }

        .earring-decoration span {
          height: 1px;
          width: 45px;
          background: #c8cebd;
        }

        .earring-collection {
          width: 100%;
          max-width: 1200px;
          margin: auto;
          padding: 35px 30px 90px;
        }

        .earring-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 12px;
          border-bottom: 1px solid #dfe1d7;
          padding-bottom: 22px;
          margin-bottom: 35px;
        }

        .earring-heading small {
          color: #899779;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .earring-heading h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          margin: 8px 0 0;
        }

        .earring-count {
          color: #85877d;
          font-size: 10px;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .earring-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px 25px;
        }

        .earring-card {
          min-width: 0;
          background: white;
          border: 1px solid #ebe9e1;
          overflow: hidden;
          transition: .35s ease;
        }

        .earring-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(53,65,48,.09);
        }

        .earring-image {
          height: 320px;
          padding: 16px;
          background: #f0eee6;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .earring-image img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          transition: .6s ease;
        }

        .earring-card:hover .earring-image img {
          transform: scale(1.055);
        }

        .earring-view {
          position: absolute;
          bottom: 15px;
          right: 15px;
          background: rgba(255,255,255,.93);
          padding: 9px 13px;
          font-size: 9px;
          letter-spacing: 1px;
          color: #53624d;
          opacity: 0;
          transform: translateY(8px);
          transition: .3s;
        }

        .earring-card:hover .earring-view {
          opacity: 1;
          transform: translateY(0);
        }

        .earring-info {
          padding: 21px 20px 23px;
        }

        .earring-category {
          color: #899779;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .earring-info h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0 16px;
          min-height: 58px;
        }

        .earring-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          border-top: 1px solid #efeee8;
          padding-top: 16px;
        }

        .earring-price {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #53624d;
          white-space: nowrap;
        }

        .earring-add {
          background: #77866d;
          color: white;
          border: 1px solid #77866d;
          padding: 12px 14px;
          font-size: 9px;
          letter-spacing: 1px;
          font-weight: bold;
          cursor: pointer;
          transition: .3s;
        }

        .earring-add:hover,
        .earring-add.added {
          background: #455540;
          border-color: #455540;
        }

        .earring-banner {
          background: #e9ede3;
          text-align: center;
          padding: 65px 20px;
        }

        .earring-banner small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .earring-banner h2 {
          font-family: Georgia, serif;
          font-size: 39px;
          font-weight: 400;
          margin: 16px 0;
          color: #3c4a39;
        }

        .earring-banner h2 em {
          color: #849176;
        }

        .earring-banner p {
          color: #7e8577;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .earring-heart {
          color: #849176;
          font-size: 23px;
          margin-top: 15px;
        }

        .earring-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(27,35,26,.78);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .earring-modal {
          width: 100%;
          max-width: 880px;
          max-height: 90vh;
          overflow-y: auto;
          background: #faf9f5;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          animation: earringOpen .3s ease;
          box-shadow: 0 20px 70px rgba(0,0,0,.25);
          overscroll-behavior: contain;
        }

        @keyframes earringOpen {
          from {
            opacity: 0;
            transform: translateY(15px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .earring-modal-image {
          background: #eeece3;
          min-height: 450px;
          padding: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .earring-modal-image img {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: contain;
        }

        .earring-modal-content {
          min-width: 0;
          padding: 55px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .earring-modal-content small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .earring-modal-content h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          line-height: 1.3;
          margin: 18px 0;
          color: #344234;
        }

        .earring-modal-content p {
          color: #7c8177;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .earring-modal-price {
          font-family: Georgia, serif;
          font-size: 29px;
          color: #53624d;
          margin: 20px 0 25px;
        }

        .earring-modal-add {
          width: 100%;
          padding: 16px;
          background: #77866d;
          color: white;
          border: 1px solid #77866d;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2px;
          cursor: pointer;
          transition: .3s;
        }

        .earring-modal-add:hover,
        .earring-modal-add.added {
          background: #455540;
          border-color: #455540;
        }

        .earring-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 50%;
          background: white;
          color: #53624d;
          font-size: 23px;
          cursor: pointer;
          z-index: 2;
        }

        .earring-close:hover {
          background: #77866d;
          color: white;
        }

        @media(max-width:900px) {
          .earring-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px 18px;
          }

          .earring-image {
            height: 290px;
          }
        }

        @media(max-width:600px) {
          .earring-intro {
            padding: 45px 15px 32px;
          }

          .earring-intro-label {
            font-size: 8px;
            letter-spacing: 3px;
            margin-bottom: 15px;
          }

          .earring-intro h1 {
            font-size: clamp(32px, 8vw, 39px);
          }

          .earring-intro p {
            font-size: 13px;
            line-height: 1.8;
            margin-top: 15px;
          }

          .earring-decoration {
            margin-top: 18px;
          }

          .earring-collection {
            padding: 28px 12px 55px;
          }

          .earring-heading {
            align-items: center;
            margin-bottom: 22px;
            padding-bottom: 16px;
          }

          .earring-heading h2 {
            font-size: clamp(20px, 5vw, 25px);
          }

          .earring-heading small {
            font-size: 7px;
            letter-spacing: 1.5px;
          }

          .earring-count {
            font-size: 8px;
            letter-spacing: 0;
          }

          .earring-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px 10px;
          }

          .earring-card:hover {
            transform: none;
            box-shadow: none;
          }

          .earring-image {
            height: clamp(145px, 43vw, 200px);
            padding: 8px;
          }

          .earring-info {
            padding: 12px 9px 13px;
          }

          .earring-category {
            font-size: 7px;
            letter-spacing: .7px;
          }

          .earring-info h3 {
            font-size: clamp(14px, 3.8vw, 16px);
            line-height: 1.35;
            min-height: 44px;
            margin: 7px 0 10px;
          }

          .earring-bottom-row {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 9px;
            padding-top: 10px;
          }

          .earring-price {
            font-size: 19px;
          }

          .earring-add {
            width: 100%;
            padding: 11px 4px;
            font-size: 8px;
            letter-spacing: .5px;
          }

          .earring-view {
            display: none;
          }

          .earring-banner {
            padding: 45px 15px;
          }

          .earring-banner small {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .earring-banner h2 {
            font-size: 28px;
            line-height: 1.3;
          }

          .earring-banner p {
            font-size: 12px;
          }

          .earring-overlay {
            padding: 12px;
          }

          .earring-modal {
            grid-template-columns: 1fr;
            max-width: 420px;
            max-height: 92vh;
          }

          .earring-modal-image {
            min-height: 0;
            height: clamp(190px, 48vw, 250px);
            padding: 12px;
          }

          .earring-modal-image img {
            max-height: 100%;
          }

          .earring-modal-content {
            padding: 22px 20px 24px;
          }

          .earring-modal-content h2 {
            font-size: 25px;
            margin: 10px 0;
          }

          .earring-modal-content p {
            font-size: 13px;
            line-height: 1.7;
            margin: 5px 0;
          }

          .earring-modal-price {
            font-size: 23px;
            margin: 12px 0 16px;
          }

          .earring-modal-add {
            padding: 14px;
          }

          .earring-close {
            top: 9px;
            right: 9px;
            width: 33px;
            height: 33px;
          }
        }

        @media(max-width:350px) {
          .earring-collection {
            padding-left: 9px;
            padding-right: 9px;
          }

          .earring-grid {
            gap: 12px 8px;
          }

          .earring-image {
            height: 145px;
          }

          .earring-info {
            padding: 10px 7px;
          }

          .earring-info h3 {
            font-size: 14px;
          }

          .earring-heading h2 {
            font-size: 19px;
          }

          .earring-count {
            font-size: 7px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .earring-boutique *,
          .earring-boutique *::before,
          .earring-boutique *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <section className="earring-intro">
        <span className="earring-intro-label">
          THE ART OF HANDMADE
        </span>

        <h1>
          Beautiful <em>Earring Creations</em>
        </h1>

        <p>
          Little pieces of jewellery, crafted with love,
          care and creativity. Discover beautiful handmade
          earrings made just for you.
          <br />
          Customization Available ♡
        </p>

        <div className="earring-decoration">
          <span></span>
          ♡
          <span></span>
        </div>
      </section>

      <section className="earring-collection">
        <div className="earring-heading">
          <div>
            <small>HANDCRAFTED WITH LOVE</small>
            <h2>Our Earring Collection</h2>
          </div>

          <span className="earring-count">
            09 UNIQUE PIECES
          </span>
        </div>

        <div className="earring-grid">
          {earrings.map((product) => (
            <div className="earring-card" key={product.id}>
              <div
                className="earring-image"
                onClick={() => setSelectedProduct(product)}
                title="View product details"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <span className="earring-view">
                  VIEW DETAILS +
                </span>
              </div>

              <div className="earring-info">
                <span className="earring-category">
                  Handmade Earrings
                </span>

                <h3>{product.name}</h3>

                <div className="earring-bottom-row">
                  <span className="earring-price">
                    ₹{product.price}
                  </span>

                  <button
                    className={
                      addedProduct === product.id
                        ? "earring-add added"
                        : "earring-add"
                    }
                    onClick={() => handleAddToCart(product)}
                  >
                    {addedProduct === product.id
                      ? "ADDED ✓"
                      : "ADD TO CART +"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="earring-banner">
        <small>A LITTLE PIECE OF ELEGANCE</small>

        <h2>
          Crafted with <em>Love</em>, Just for You
        </h2>

        <p>
          Every earring is handmade with patience and creativity.
          <br />
          Add a little sparkle to your everyday moments.
        </p>

        <div className="earring-heart">♡</div>
      </section>

      {selectedProduct && (
        <div
          className="earring-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="earring-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="earring-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              ×
            </button>

            <div className="earring-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="earring-modal-content">
              <small>HANDMADE WITH LOVE</small>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="earring-modal-price">
                ₹{selectedProduct.price}
              </div>

              <button
                className={
                  addedProduct === selectedProduct.id
                    ? "earring-modal-add added"
                    : "earring-modal-add"
                }
                onClick={() => handleAddToCart(selectedProduct)}
              >
                {addedProduct === selectedProduct.id
                  ? "ADDED TO CART ✓"
                  : "ADD TO CART +"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Earrings;
