
import React, { useState } from "react";

import r1 from "../assets/r1.jpeg";
import rk1 from "../assets/rk1.jpeg";
import rk2 from "../assets/rk2.jpeg";
import rk3 from "../assets/rk3.jpeg";
import rk4 from "../assets/rk4.jpeg";

const resinProducts = [
  {
    id: 21,
    name: "Resin Art",
    price: 299,
    image: r1,
    description:
      "A beautiful handmade resin art piece, carefully designed with love and creativity. Its unique glossy finish gives it an elegant and premium look. Perfect for decorating your space or gifting someone special."
  },
  {
    id: 22,
    name: "Resin Keychain",
    price: 149,
    image: rk1,
    description:
      "A cute handmade resin keychain with a beautiful glossy finish. Lightweight, stylish and perfect for carrying your keys. A lovely little accessory for everyday use and a thoughtful gift for your loved ones."
  },
  {
    id: 23,
    name: "Customized Resin Keychain",
    price: 179,
    image: rk2,
    description:
      "A special handmade resin keychain created to add a personal touch to your everyday accessories. Its beautiful design and shiny finish make it a perfect choice for birthdays, return gifts and special occasions."
  },
  {
    id: 24,
    name: "Cute Resin Keychain",
    price: 159,
    image: rk3,
    description:
      "A pretty and aesthetic handmade resin keychain made with attention to every little detail. Its cute appearance and glossy finish make it a perfect accessory for your bags, keys and gifting collection."
  },
  {
    id: 25,
    name: "Premium Resin Keychain",
    price: 199,
    image: rk4,
    description:
      "A premium handmade resin keychain designed with a beautiful finish and elegant look. Every piece is crafted with care, making it a unique accessory and a lovely gift for someone special."
  }
];

function Resin({ addToCart }) {
  const [addedProduct, setAddedProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    if (addToCart) {
      addToCart({
        ...product,
        category: "Resin"
      });
    }

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <div className="resin-boutique">

      <style>{`
        .resin-boutique {
          background: #f8f6f0;
          color: #344234;
          min-height: 100vh;
          font-family: 'Trebuchet MS', Arial, sans-serif;
        }

        .resin-boutique * {
          box-sizing: border-box;
        }

        /* HERO */

        .resin-intro {
          padding: 65px 20px 45px;
          text-align: center;
          background: #f8f6f0;
        }

        .resin-intro-label {
          display: block;
          color: #849176;
          font-size: 10px;
          letter-spacing: 5px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .resin-intro h1 {
          font-family: Georgia, serif;
          font-size: clamp(40px, 5vw, 65px);
          font-weight: 400;
          margin: 0;
          line-height: 1.2;
        }

        .resin-intro h1 em {
          color: #899779;
          font-weight: 400;
        }

        .resin-intro p {
          max-width: 520px;
          margin: 20px auto 0;
          color: #85877d;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.9;
        }

        .resin-decoration {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          color: #899779;
          margin-top: 25px;
          font-size: 18px;
        }

        .resin-decoration span {
          height: 1px;
          width: 45px;
          background: #c8cebd;
        }

        /* COLLECTION */

        .resin-collection {
          max-width: 1200px;
          margin: auto;
          padding: 35px 30px 90px;
        }

        .resin-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          border-bottom: 1px solid #dfe1d7;
          padding-bottom: 22px;
          margin-bottom: 35px;
        }

        .resin-heading small {
          color: #899779;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .resin-heading h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          margin: 8px 0 0;
        }

        .resin-count {
          color: #85877d;
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* GRID */

        .resin-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px 25px;
        }

        .resin-card {
          background: white;
          border: 1px solid #ebe9e1;
          overflow: hidden;
          transition: .35s ease;
        }

        .resin-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(53,65,48,.09);
        }

        .resin-image {
          height: 320px;
          padding: 16px;
          background: #f0eee6;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .resin-image img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          transition: .6s ease;
        }

        .resin-card:hover .resin-image img {
          transform: scale(1.055);
        }

        .resin-view {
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

        .resin-card:hover .resin-view {
          opacity: 1;
          transform: translateY(0);
        }

        .resin-info {
          padding: 21px 20px 23px;
        }

        .resin-category {
          color: #899779;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .resin-info h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0 16px;
          min-height: 58px;
        }

        .resin-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          border-top: 1px solid #efeee8;
          padding-top: 16px;
        }

        .resin-price {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #53624d;
        }

        .resin-add {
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

        .resin-add:hover,
        .resin-add.added {
          background: #455540;
          border-color: #455540;
        }

        /* BANNER */

        .resin-banner {
          background: #e9ede3;
          text-align: center;
          padding: 65px 20px;
        }

        .resin-banner small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .resin-banner h2 {
          font-family: Georgia, serif;
          font-size: 39px;
          font-weight: 400;
          margin: 16px 0;
          color: #3c4a39;
        }

        .resin-banner h2 em {
          color: #849176;
        }

        .resin-banner p {
          color: #7e8577;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .resin-heart {
          color: #849176;
          font-size: 23px;
          margin-top: 15px;
        }

        /* POPUP */

        .resin-overlay {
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

        .resin-modal {
          width: 100%;
          max-width: 880px;
          max-height: 90vh;
          overflow-y: auto;
          background: #faf9f5;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          animation: resinOpen .3s ease;
          box-shadow: 0 20px 70px rgba(0,0,0,.25);
        }

        @keyframes resinOpen {
          from {
            opacity: 0;
            transform: translateY(15px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .resin-modal-image {
          background: #eeece3;
          min-height: 450px;
          padding: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .resin-modal-image img {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: contain;
        }

        .resin-modal-content {
          padding: 55px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .resin-modal-content small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .resin-modal-content h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          line-height: 1.3;
          margin: 18px 0;
          color: #344234;
        }

        .resin-modal-content p {
          color: #7c8177;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .resin-modal-price {
          font-family: Georgia, serif;
          font-size: 29px;
          color: #53624d;
          margin: 20px 0 25px;
        }

        .resin-modal-add {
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

        .resin-modal-add:hover {
          background: #455540;
        }

        .resin-close {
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

        .resin-close:hover {
          background: #77866d;
          color: white;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .resin-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px 18px;
          }

          .resin-image {
            height: 290px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .resin-intro {
            padding: 50px 15px 35px;
          }

          .resin-intro-label {
            font-size: 8px;
            letter-spacing: 3px;
          }

          .resin-intro h1 {
            font-size: 39px;
          }

          .resin-intro p {
            font-size: 13px;
          }

          .resin-collection {
            padding: 30px 13px 55px;
          }

          .resin-heading {
            align-items: center;
            margin-bottom: 23px;
          }

          .resin-heading h2 {
            font-size: 25px;
          }

          .resin-heading small {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .resin-count {
            font-size: 9px;
          }

          .resin-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 17px 10px;
          }

          .resin-image {
            height: 190px;
            padding: 9px;
          }

          .resin-info {
            padding: 13px 10px 14px;
          }

          .resin-category {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .resin-info h3 {
            font-size: 16px;
            min-height: 46px;
            margin: 7px 0 12px;
          }

          .resin-bottom {
            display: block;
            padding-top: 12px;
          }

          .resin-price {
            display: block;
            font-size: 19px;
            margin-bottom: 10px;
          }

          .resin-add {
            width: 100%;
            padding: 10px 5px;
            font-size: 8px;
          }

          .resin-view {
            display: none;
          }

          .resin-banner {
            padding: 48px 15px;
          }

          .resin-banner h2 {
            font-size: 29px;
          }

          .resin-banner p {
            font-size: 12px;
          }

          .resin-modal {
            grid-template-columns: 1fr;
            max-width: 400px;
          }

          .resin-modal-image {
            min-height: 250px;
            height: 250px;
            padding: 15px;
          }

          .resin-modal-content {
            padding: 25px 22px;
          }

          .resin-modal-content h2 {
            font-size: 27px;
            margin: 12px 0;
          }

          .resin-modal-content p {
            font-size: 13px;
          }

          .resin-modal-price {
            font-size: 23px;
            margin: 12px 0 18px;
          }
        }

        @media (max-width: 350px) {
          .resin-grid {
            grid-template-columns: 1fr;
          }

          .resin-image {
            height: 260px;
          }
        }
      `}</style>

      {/* PREMIUM HERO */}

      <section className="resin-intro">
        <span className="resin-intro-label">
          THE ART OF HANDMADE
        </span>

        <h1>
          Beautiful <em>Resin Creations</em>
        </h1>

        <p>
          Little pieces of art, crafted with creativity,
          care and a beautiful glossy finish.
          Discover something special made just for you.
        </p>

        <div className="resin-decoration">
          <span></span>
          ♡
          <span></span>
        </div>
      </section>

      {/* RESIN COLLECTION */}

      <section className="resin-collection">

        <div className="resin-heading">
          <div>
            <small>HANDCRAFTED WITH LOVE</small>
            <h2>Our Resin Collection</h2>
          </div>

          <span className="resin-count">
            05 UNIQUE PIECES
          </span>
        </div>

        <div className="resin-grid">

          {resinProducts.map((product) => (
            <div className="resin-card" key={product.id}>

              <div
                className="resin-image"
                onClick={() => setSelectedProduct(product)}
                title="View product details"
              >
                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="resin-view">
                  VIEW DETAILS +
                </span>
              </div>

              <div className="resin-info">

                <span className="resin-category">
                  Handmade Resin
                </span>

                <h3>{product.name}</h3>

                <div className="resin-bottom">

                  <span className="resin-price">
                    ₹{product.price}
                  </span>

                  <button
                    className={
                      addedProduct === product.id
                        ? "resin-add added"
                        : "resin-add"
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

      <section className="resin-banner">
        <small>A LITTLE PIECE OF ART</small>

        <h2>
          Crafted with <em>Love</em>, Just for You
        </h2>

        <p>
          Every resin creation is special in its own way.
          <br />
          Make your moments memorable with handmade art.
        </p>

        <div className="resin-heart">♡</div>
      </section>

      {/* PRODUCT POPUP */}

      {selectedProduct && (
        <div
          className="resin-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="resin-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="resin-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="resin-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="resin-modal-content">

              <small>HANDMADE WITH LOVE</small>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="resin-modal-price">
                ₹{selectedProduct.price}
              </div>

              <button
                className="resin-modal-add"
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

export default Resin;
