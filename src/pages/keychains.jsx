
import React, { useState } from "react";

import k1 from "../assets/k1.jpeg";
import k2 from "../assets/k2.jpeg";
import k3 from "../assets/k3.jpeg";
import k4 from "../assets/k4.jpeg";
import k5 from "../assets/k5.jpeg";
import k6 from "../assets/k6.jpeg";
import k7 from "../assets/k7.jpeg";
import k8 from "../assets/k8.jpeg";
import k9 from "../assets/k9.jpeg";
import k10 from "../assets/k10.jpeg";

const keychains = [
  {
    id: 31,
    name: "Cute Resin Keychain",
    price: 149,
    image: k1,
    description: "A cute handmade resin keychain designed with beautiful details. Perfect for your keys, bags and gifting."
  },
  {
    id: 32,
    name: "Floral Resin Keychain",
    price: 179,
    image: k2,
    description: "A beautiful floral-inspired resin keychain made with love. A perfect little accessory for everyday use."
  },
  {
    id: 33,
    name: "Personalized Name Keychain",
    price: 199,
    image: k3,
    description: "A stylish handmade name keychain. Personalize your everyday accessories with something special."
  },
  {
    id: 34,
    name: "Aesthetic Resin Keychain",
    price: 149,
    image: k4,
    description: "An aesthetic handmade keychain that adds a charming touch to your keys and handbags."
  },
  {
    id: 35,
    name: "Heart Shape Keychain",
    price: 129,
    image: k5,
    description: "A lovely heart-shaped keychain, handmade with care. A sweet little gift for someone special."
  },
  {
    id: 36,
    name: "Designer Keychain",
    price: 179,
    image: k6,
    description: "A unique designer keychain made for people who love handmade and creative accessories."
  },
  {
    id: 37,
    name: "Cute Mini Keychain",
    price: 119,
    image: k7,
    description: "A cute mini handmade keychain that makes your everyday essentials look more special."
  },
  {
    id: 38,
    name: "Premium Resin Keychain",
    price: 229,
    image: k8,
    description: "A premium handmade resin keychain with an elegant finish. Perfect for personal use and gifting."
  },
  {
    id: 39,
    name: "Customized Gift Keychain",
    price: 199,
    image: k9,
    description: "A thoughtful customized keychain created especially for you. A memorable gift for your loved ones."
  },
  {
    id: 40,
    name: "Elegant Handmade Keychain",
    price: 159,
    image: k10,
    description: "An elegant handmade keychain that combines creativity and simplicity in one beautiful accessory."
  }
];

function Keychain({ addToCart }) {
  const [addedProduct, setAddedProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    if (addToCart) {
      addToCart({
        ...product,
        category: "Keychains"
      });
    }

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <div className="keychain-boutique">

      <style>{`
        .keychain-boutique {
          background: #f8f6f0;
          color: #344234;
          min-height: 100vh;
          font-family: 'Trebuchet MS', Arial, sans-serif;
        }

        .keychain-boutique * {
          box-sizing: border-box;
        }

        /* HERO */

        .keychain-intro {
          padding: 65px 20px 45px;
          text-align: center;
          background: #f8f6f0;
        }

        .keychain-intro-label {
          display: block;
          color: #849176;
          font-size: 10px;
          letter-spacing: 5px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .keychain-intro h1 {
          font-family: Georgia, serif;
          font-size: clamp(40px, 5vw, 65px);
          font-weight: 400;
          margin: 0;
          line-height: 1.2;
        }

        .keychain-intro h1 em {
          color: #899779;
          font-weight: 400;
        }

        .keychain-intro p {
          max-width: 520px;
          margin: 20px auto 0;
          color: #85877d;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.9;
        }

        .keychain-decoration {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          color: #899779;
          margin-top: 25px;
          font-size: 18px;
        }

        .keychain-decoration span {
          height: 1px;
          width: 45px;
          background: #c8cebd;
        }

        /* COLLECTION */

        .keychain-collection {
          max-width: 1200px;
          margin: auto;
          padding: 35px 30px 90px;
        }

        .keychain-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          border-bottom: 1px solid #dfe1d7;
          padding-bottom: 22px;
          margin-bottom: 35px;
        }

        .keychain-heading small {
          color: #899779;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .keychain-heading h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          margin: 8px 0 0;
        }

        .keychain-count {
          color: #85877d;
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* GRID */

        .keychain-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px 25px;
        }

        .keychain-card {
          background: white;
          border: 1px solid #ebe9e1;
          overflow: hidden;
          transition: .35s ease;
        }

        .keychain-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(53,65,48,.09);
        }

        .keychain-image {
          height: 320px;
          padding: 16px;
          background: #f0eee6;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .keychain-image img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          transition: .6s ease;
        }

        .keychain-card:hover .keychain-image img {
          transform: scale(1.055);
        }

        .keychain-view {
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

        .keychain-card:hover .keychain-view {
          opacity: 1;
          transform: translateY(0);
        }

        .keychain-info {
          padding: 21px 20px 23px;
        }

        .keychain-category {
          color: #899779;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .keychain-info h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0 16px;
          min-height: 58px;
        }

        .keychain-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          border-top: 1px solid #efeee8;
          padding-top: 16px;
        }

        .keychain-price {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #53624d;
        }

        .keychain-add {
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

        .keychain-add:hover,
        .keychain-add.added {
          background: #455540;
          border-color: #455540;
        }

        /* BANNER */

        .keychain-banner {
          background: #e9ede3;
          text-align: center;
          padding: 65px 20px;
        }

        .keychain-banner small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .keychain-banner h2 {
          font-family: Georgia, serif;
          font-size: 39px;
          font-weight: 400;
          margin: 16px 0;
          color: #3c4a39;
        }

        .keychain-banner h2 em {
          color: #849176;
        }

        .keychain-banner p {
          color: #7e8577;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .keychain-heart {
          color: #849176;
          font-size: 23px;
          margin-top: 15px;
        }

        /* POPUP */

        .keychain-overlay {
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

        .keychain-modal {
          width: 100%;
          max-width: 880px;
          max-height: 90vh;
          overflow-y: auto;
          background: #faf9f5;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          animation: keychainOpen .3s ease;
          box-shadow: 0 20px 70px rgba(0,0,0,.25);
        }

        @keyframes keychainOpen {
          from {
            opacity: 0;
            transform: translateY(15px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .keychain-modal-image {
          background: #eeece3;
          min-height: 450px;
          padding: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .keychain-modal-image img {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: contain;
        }

        .keychain-modal-content {
          padding: 55px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .keychain-modal-content small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .keychain-modal-content h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          line-height: 1.3;
          margin: 18px 0;
          color: #344234;
        }

        .keychain-modal-content p {
          color: #7c8177;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .keychain-modal-price {
          font-family: Georgia, serif;
          font-size: 29px;
          color: #53624d;
          margin: 20px 0 25px;
        }

        .keychain-modal-add {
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

        .keychain-modal-add:hover,
        .keychain-modal-add.added {
          background: #455540;
          border-color: #455540;
        }

        .keychain-close {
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

        .keychain-close:hover {
          background: #77866d;
          color: white;
        }

        /* TABLET */

        @media(max-width:900px) {
          .keychain-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 25px 18px;
          }

          .keychain-image {
            height: 290px;
          }
        }

        /* MOBILE */

        @media(max-width:600px) {
          .keychain-intro {
            padding: 50px 15px 35px;
          }

          .keychain-intro-label {
            font-size: 8px;
            letter-spacing: 3px;
          }

          .keychain-intro h1 {
            font-size: 39px;
          }

          .keychain-intro p {
            font-size: 13px;
          }

          .keychain-collection {
            padding: 30px 13px 55px;
          }

          .keychain-heading {
            align-items: center;
            margin-bottom: 23px;
          }

          .keychain-heading h2 {
            font-size: 25px;
          }

          .keychain-heading small {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .keychain-count {
            font-size: 9px;
          }

          .keychain-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 17px 10px;
          }

          .keychain-image {
            height: 190px;
            padding: 9px;
          }

          .keychain-info {
            padding: 13px 10px 14px;
          }

          .keychain-category {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .keychain-info h3 {
            font-size: 16px;
            min-height: 46px;
            margin: 7px 0 12px;
          }

          .keychain-bottom-row {
            display: block;
            padding-top: 12px;
          }

          .keychain-price {
            display: block;
            font-size: 19px;
            margin-bottom: 10px;
          }

          .keychain-add {
            width: 100%;
            padding: 10px 5px;
            font-size: 8px;
          }

          .keychain-view {
            display: none;
          }

          .keychain-banner {
            padding: 48px 15px;
          }

          .keychain-banner h2 {
            font-size: 29px;
          }

          .keychain-banner p {
            font-size: 12px;
          }

          .keychain-modal {
            grid-template-columns: 1fr;
            max-width: 400px;
          }

          .keychain-modal-image {
            min-height: 250px;
            height: 250px;
            padding: 15px;
          }

          .keychain-modal-content {
            padding: 25px 22px;
          }

          .keychain-modal-content h2 {
            font-size: 27px;
            margin: 12px 0;
          }

          .keychain-modal-content p {
            font-size: 13px;
          }

          .keychain-modal-price {
            font-size: 23px;
            margin: 12px 0 18px;
          }
        }

        @media(max-width:350px) {
          .keychain-grid {
            grid-template-columns: 1fr;
          }

          .keychain-image {
            height: 260px;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="keychain-intro">
        <span className="keychain-intro-label">
          THE ART OF HANDMADE
        </span>

        <h1>
          Beautiful <em>Keychain Creations</em>
        </h1>

        <p>
          Little handmade charms, crafted with love,
          care and creativity. Discover beautiful keychains
          made just for you.
          <br />
          Customization Available ♡
        </p>

        <div className="keychain-decoration">
          <span></span>
          ♡
          <span></span>
        </div>
      </section>

      {/* COLLECTION */}

      <section className="keychain-collection">

        <div className="keychain-heading">
          <div>
            <small>HANDCRAFTED WITH LOVE</small>
            <h2>Our Keychain Collection</h2>
          </div>

          <span className="keychain-count">
            10 UNIQUE PIECES
          </span>
        </div>

        <div className="keychain-grid">

          {keychains.map((product) => (
            <div className="keychain-card" key={product.id}>

              <div
                className="keychain-image"
                onClick={() => setSelectedProduct(product)}
                title="View product details"
              >
                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="keychain-view">
                  VIEW DETAILS +
                </span>
              </div>

              <div className="keychain-info">

                <span className="keychain-category">
                  Handmade Keychains
                </span>

                <h3>{product.name}</h3>

                <div className="keychain-bottom-row">

                  <span className="keychain-price">
                    ₹{product.price}
                  </span>

                  <button
                    className={
                      addedProduct === product.id
                        ? "keychain-add added"
                        : "keychain-add"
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

      {/* BOTTOM BANNER */}

      <section className="keychain-banner">
        <small>A LITTLE PIECE OF HAPPINESS</small>

        <h2>
          Crafted with <em>Love</em>, Just for You
        </h2>

        <p>
          Every keychain is handmade with patience and creativity.
          <br />
          Carry a little happiness wherever you go.
        </p>

        <div className="keychain-heart">♡</div>
      </section>

      {/* PRODUCT POPUP */}

      {selectedProduct && (
        <div
          className="keychain-overlay"
          onClick={() => setSelectedProduct(null)}
        >

          <div
            className="keychain-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="keychain-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="keychain-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="keychain-modal-content">

              <small>HANDMADE WITH LOVE</small>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="keychain-modal-price">
                ₹{selectedProduct.price}
              </div>

              <button
                className={
                  addedProduct === selectedProduct.id
                    ? "keychain-modal-add added"
                    : "keychain-modal-add"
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

export default Keychain;
