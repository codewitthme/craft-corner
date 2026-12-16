
import React, { useState } from "react";

import flower1 from "../assets/flower1.jpeg";
import flower2 from "../assets/flower2.jpeg";
import flower3 from "../assets/flower3.jpeg";

import e1 from "../assets/e1.jpeg";
import e2 from "../assets/e2.jpeg";
import e3 from "../assets/e3.jpeg";

import k1 from "../assets/k1.jpeg";
import k2 from "../assets/k2.jpeg";
import k3 from "../assets/k3.jpeg";

import c1 from "../assets/c1.jpeg";
import ck from "../assets/ck.jpeg";
import cl2 from "../assets/cl2.jpeg";
import h1 from "../assets/h1.jpeg";
import m1 from "../assets/m1.jpeg";

const products = [
  {
    id: 1,
    name: "Beautiful Flower Bouquet",
    category: "Flowers",
    price: 299,
    image: flower1,
    description: "A beautiful handmade flower bouquet, created with love and care. Perfect for gifting and special occasions.",
  },
  {
    id: 2,
    name: "Handmade Flower Collection",
    category: "Flowers",
    price: 249,
    image: flower2,
    description: "A lovely handmade floral creation to make your special moments memorable.",
  },
  {
    id: 3,
    name: "Special Floral Creation",
    category: "Flowers",
    price: 349,
    image: flower3,
    description: "A unique handmade flower design, perfect for decorating and gifting.",
  },
  {
    id: 4,
    name: "Pretty Handmade Earrings",
    category: "Earrings",
    price: 199,
    image: e1,
    description: "Beautiful handmade earrings designed to add charm to your everyday look.",
  },
  {
    id: 5,
    name: "Elegant Designer Earrings",
    category: "Earrings",
    price: 249,
    image: e2,
    description: "Elegant and stylish handmade earrings for your special occasions.",
  },
  {
    id: 6,
    name: "Cute Earrings",
    category: "Earrings",
    price: 299,
    image: e3,
    description: "Cute handmade earrings with a unique and aesthetic design.",
  },
  {
    id: 7,
    name: "Cute Handmade Keychain",
    category: "Keychains",
    price: 149,
    image: k1,
    description: "A cute handmade keychain to make your everyday essentials special.",
  },
  {
    id: 8,
    name: "Flower Keychain",
    category: "Keychains",
    price: 179,
    image: k2,
    description: "A beautiful floral keychain, perfect for bags and gifting.",
  },
  {
    id: 9,
    name: "Aesthetic Keychain",
    category: "Keychains",
    price: 199,
    image: k3,
    description: "A stylish handmade keychain with an aesthetic touch.",
  },
  {
    id: 10,
    name: "Creative Handmade Craft",
    category: "Handmade",
    price: 249,
    image: c1,
    description: "A creative handmade piece made with attention to every little detail.",
  },
  {
    id: 11,
    name: "Cute Craft Collection",
    category: "Handmade",
    price: 199,
    image: ck,
    description: "A special handmade creation for craft lovers.",
  },
  {
    id: 12,
    name: "Special Artistic Creation",
    category: "Resin Art",
    price: 299,
    image: cl2,
    description: "A beautiful artistic resin creation, made with care.",
  },
  {
    id: 13,
    name: "Clay Art Collection",
    category: "Clay Art",
    price: 249,
    image: cl2,
    description: "A unique clay art creation with a cute handmade finish.",
  },
  {
    id: 14,
    name: "Handmade Special Gift",
    category: "Handmade",
    price: 199,
    image: h1,
    description: "A thoughtful handmade gift for your loved ones.",
  },
  {
    id: 15,
    name: "Unique Creative Collection",
    category: "Handmade",
    price: 299,
    image: m1,
    description: "A unique handmade creation made especially for craft lovers.",
  },
];

function Product({ addToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedProduct, setAddedProduct] = useState(null);

  const handleAddToCart = (product) => {
    if (addToCart) {
      addToCart(product);
    }

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <div className="boutique-page">
      <style>{`
        .boutique-page {
          background: #f8f6f0;
          color: #344234;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          font-family: 'Trebuchet MS', Arial, sans-serif;
        }

        .boutique-page *,
        .boutique-page *::before,
        .boutique-page *::after {
          box-sizing: border-box;
        }

        .boutique-page img {
          max-width: 100%;
        }

        /* INTRO */

        .boutique-intro {
          padding: 65px 20px 45px;
          text-align: center;
          background: #f8f6f0;
        }

        .intro-label {
          font-size: 10px;
          letter-spacing: 5px;
          color: #849176;
          font-weight: 600;
          display: block;
          margin-bottom: 20px;
        }

        .boutique-intro h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 5vw, 65px);
          font-weight: 400;
          line-height: 1.15;
          margin: 0;
          color: #344234;
        }

        .boutique-intro h1 em {
          color: #899779;
          font-weight: 400;
        }

        .intro-description {
          max-width: 500px;
          margin: 20px auto 0;
          color: #85877d;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.9;
        }

        .intro-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          margin-top: 25px;
          color: #899779;
          font-size: 18px;
        }

        .intro-decoration span {
          width: 45px;
          height: 1px;
          background: #c8cebd;
        }

        /* COLLECTION */

        .collection-section {
          width: 100%;
          max-width: 1320px;
          margin: auto;
          padding: 35px 35px 90px;
        }

        .collection-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          border-bottom: 1px solid #dfe1d7;
          padding-bottom: 22px;
          margin-bottom: 35px;
          gap: 12px;
        }

        .collection-heading small {
          color: #899779;
          letter-spacing: 3px;
          font-size: 9px;
          font-weight: bold;
        }

        .collection-heading h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          margin: 8px 0 0;
        }

        .collection-count {
          font-size: 11px;
          letter-spacing: 1px;
          color: #85877d;
          white-space: nowrap;
        }

        /* PRODUCT GRID */

        .boutique-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 40px 25px;
        }

        .boutique-card {
          min-width: 0;
          background: #fff;
          border: 1px solid #ebe9e1;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
          overflow: hidden;
        }

        .boutique-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(53, 65, 48, 0.09);
        }

        .boutique-image {
          height: 330px;
          padding: 16px;
          background: #f0eee6;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .boutique-image img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          transition: transform 0.6s ease;
        }

        .boutique-card:hover .boutique-image img {
          transform: scale(1.055);
        }

        .image-view {
          position: absolute;
          bottom: 15px;
          right: 15px;
          background: rgba(255,255,255,0.92);
          padding: 9px 13px;
          font-size: 9px;
          letter-spacing: 1px;
          color: #53624d;
          opacity: 0;
          transform: translateY(8px);
          transition: 0.3s;
        }

        .boutique-card:hover .image-view {
          opacity: 1;
          transform: translateY(0);
        }

        .boutique-info {
          padding: 21px 20px 23px;
        }

        .boutique-category {
          color: #899779;
          font-size: 9px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: bold;
        }

        .boutique-info h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0 16px;
          min-height: 58px;
          color: #394639;
          overflow-wrap: anywhere;
        }

        .boutique-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-top: 1px solid #efeee8;
          padding-top: 16px;
        }

        .boutique-price {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #53624d;
          white-space: nowrap;
        }

        .boutique-add {
          background: #77866d;
          border: 1px solid #77866d;
          color: white;
          padding: 12px 15px;
          font-size: 9px;
          letter-spacing: 1px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .boutique-add:hover {
          background: #455540;
          border-color: #455540;
        }

        .boutique-add.added {
          background: #455540;
        }

        /* BOTTOM BANNER */

        .boutique-banner {
          background: #e9ede3;
          padding: 65px 20px;
          text-align: center;
        }

        .banner-label {
          color: #849176;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .boutique-banner h2 {
          font-family: Georgia, serif;
          font-size: 39px;
          font-weight: 400;
          margin: 16px 0;
          color: #3c4a39;
        }

        .boutique-banner h2 em {
          color: #849176;
        }

        .boutique-banner p {
          color: #7e8577;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.8;
        }

        .banner-heart {
          font-size: 23px;
          color: #849176;
          margin-top: 17px;
        }

        /* PRODUCT POPUP */

        .boutique-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(27, 35, 26, 0.78);
          backdrop-filter: blur(5px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          overflow-y: auto;
        }

        .boutique-modal {
          background: #faf9f5;
          width: 100%;
          max-width: 880px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
          animation: boutiqueOpen 0.3s ease;
          box-shadow: 0 20px 70px rgba(0,0,0,0.25);
        }

        @keyframes boutiqueOpen {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .boutique-modal-image {
          background: #eeece3;
          min-height: 460px;
          padding: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .boutique-modal-image img {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: contain;
        }

        .boutique-modal-content {
          padding: 55px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .modal-label {
          color: #849176;
          letter-spacing: 3px;
          font-size: 9px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .boutique-modal-content h2 {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: 34px;
          line-height: 1.3;
          color: #344234;
          margin: 18px 0;
        }

        .boutique-modal-content p {
          color: #7c8177;
          font-family: Georgia, serif;
          line-height: 1.9;
          font-size: 14px;
        }

        .modal-price {
          font-family: Georgia, serif;
          font-size: 29px;
          color: #53624d;
          margin: 20px 0 25px;
        }

        .modal-add-button {
          width: 100%;
          padding: 16px;
          background: #77866d;
          border: 1px solid #77866d;
          color: white;
          letter-spacing: 2px;
          font-size: 10px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .modal-add-button:hover {
          background: #455540;
        }

        .modal-close {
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

        .modal-close:hover {
          background: #77866d;
          color: white;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .boutique-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px 18px;
          }

          .boutique-image {
            height: 290px;
          }

          .collection-section {
            padding-left: 22px;
            padding-right: 22px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .boutique-intro {
            padding: 45px 16px 32px;
          }

          .intro-label {
            font-size: 8px;
            letter-spacing: 3px;
            margin-bottom: 14px;
          }

          .boutique-intro h1 {
            font-size: clamp(30px, 8vw, 39px);
            line-height: 1.2;
          }

          .intro-description {
            font-size: 13px;
            line-height: 1.8;
            margin-top: 15px;
          }

          .intro-decoration {
            margin-top: 18px;
          }

          .collection-section {
            padding: 28px 13px 50px;
          }

          .collection-heading {
            align-items: center;
            margin-bottom: 22px;
            padding-bottom: 16px;
          }

          .collection-heading h2 {
            font-size: clamp(20px, 5.2vw, 25px);
          }

          .collection-heading small {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .collection-count {
            font-size: 8px;
            letter-spacing: 0.5px;
          }

          .boutique-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px 10px;
          }

          .boutique-card:hover {
            transform: none;
            box-shadow: none;
          }

          .boutique-image {
            height: clamp(145px, 43vw, 195px);
            padding: 8px;
          }

          .boutique-info {
            padding: 12px 10px 13px;
          }

          .boutique-category {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .boutique-info h3 {
            font-size: clamp(14px, 3.8vw, 16px);
            line-height: 1.35;
            min-height: 42px;
            margin: 7px 0 10px;
          }

          .boutique-bottom {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 9px;
            padding-top: 11px;
          }

          .boutique-price {
            font-size: 19px;
          }

          .boutique-add {
            width: 100%;
            min-height: 38px;
            padding: 9px 4px;
            font-size: 8px;
            letter-spacing: 0.5px;
          }

          .image-view {
            display: none;
          }

          .boutique-banner {
            padding: 45px 17px;
          }

          .banner-label {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .boutique-banner h2 {
            font-size: clamp(25px, 7vw, 30px);
            line-height: 1.3;
          }

          .boutique-banner p {
            font-size: 12px;
            line-height: 1.8;
          }

          /* MOBILE POPUP */

          .boutique-overlay {
            padding: 12px;
            align-items: center;
          }

          .boutique-modal {
            display: flex;
            flex-direction: column;
            width: 100%;
            max-width: 420px;
            max-height: 92dvh;
            overflow-y: auto;
          }

          .boutique-modal-image {
            min-height: 0;
            height: clamp(190px, 48vh, 270px);
            flex-shrink: 0;
            padding: 15px;
          }

          .boutique-modal-image img {
            height: 100%;
            max-height: 100%;
          }

          .boutique-modal-content {
            padding: 22px 20px 25px;
          }

          .modal-label {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .boutique-modal-content h2 {
            font-size: 25px;
            margin: 10px 0;
          }

          .boutique-modal-content p {
            font-size: 13px;
            line-height: 1.7;
            margin: 5px 0;
          }

          .modal-price {
            font-size: 25px;
            margin: 15px 0 18px;
          }

          .modal-add-button {
            padding: 14px;
            font-size: 10px;
          }

          .modal-close {
            position: sticky;
            float: right;
            align-self: flex-end;
            margin-bottom: -36px;
            top: 8px;
            right: 8px;
          }
        }

        @media (max-width: 360px) {
          .collection-section {
            padding-left: 9px;
            padding-right: 9px;
          }

          .boutique-grid {
            gap: 13px 8px;
          }

          .boutique-info {
            padding: 10px 8px 11px;
          }

          .boutique-info h3 {
            font-size: 14px;
          }

          .boutique-price {
            font-size: 17px;
          }

          .collection-heading h2 {
            font-size: 19px;
          }

          .collection-count {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .boutique-page *,
          .boutique-page *::before,
          .boutique-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* PREMIUM INTRO */}

      <section className="boutique-intro">
        <span className="intro-label">
          THE ART OF HANDMADE
        </span>

        <h1>
          A Little Piece of <em>Happiness</em>
        </h1>

        <p className="intro-description">
          Thoughtfully handcrafted, beautifully detailed
          and made with love. Discover little treasures
          that make everyday moments special.
        </p>

        <div className="intro-decoration">
          <span></span>
          ♡
          <span></span>
        </div>
      </section>

      {/* COLLECTION */}

      <section className="collection-section">
        <div className="collection-heading">
          <div>
            <small>MADE WITH LOVE</small>
            <h2>Our Curated Collection</h2>
          </div>

          <span className="collection-count">
            15 UNIQUE PIECES
          </span>
        </div>

        <div className="boutique-grid">
          {products.map((product) => (
            <div className="boutique-card" key={product.id}>
              <div
                className="boutique-image"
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
                />

                <span className="image-view">
                  VIEW DETAILS +
                </span>
              </div>

              <div className="boutique-info">
                <span className="boutique-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="boutique-bottom">
                  <span className="boutique-price">
                    ₹{product.price}
                  </span>

                  <button
                    className={
                      addedProduct === product.id
                        ? "boutique-add added"
                        : "boutique-add"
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

      {/* CUSTOMIZATION BANNER */}

      <section className="boutique-banner">
        <span className="banner-label">
          A THOUGHTFUL LITTLE SOMETHING
        </span>

        <h2>
          Made with <em>Love</em>, Just for You
        </h2>

        <p>
          Every little creation tells a story.
          Make yours special with our handmade collection.
          <br />
          Customization available on selected products.
        </p>

        <div className="banner-heart">♡</div>
      </section>

      {/* PRODUCT DETAILS POPUP */}

      {selectedProduct && (
        <div
          className="boutique-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="boutique-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              ×
            </button>

            <div className="boutique-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="boutique-modal-content">
              <span className="modal-label">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="modal-price">
                ₹{selectedProduct.price}
              </div>

              <button
                className="modal-add-button"
                onClick={() => handleAddToCart(selectedProduct)}
              >
                ADD TO CART +
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
