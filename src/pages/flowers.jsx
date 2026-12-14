
import React, { useState } from "react";

import flower1 from "../assets/flower1.jpeg";
import flower2 from "../assets/flower2.jpeg";
import flower3 from "../assets/flower3.jpeg";
import flower4 from "../assets/flower4.jpeg";
import flower5 from "../assets/flower5.jpeg";
import flower6 from "../assets/flower6.jpeg";

const flowerProducts = [
  {
    id: 1,
    name: "Rose Bouquet",
    price: 499,
    image: flower1,
    description:
      "A beautiful handmade rose bouquet created with love and care. A perfect gift for birthdays, anniversaries and special occasions."
  },
  {
    id: 2,
    name: "Pink Rose Bouquet",
    price: 399,
    image: flower2,
    description:
      "A pretty pink rose bouquet that adds sweetness and elegance to every special moment. A lovely handmade gift for someone special."
  },
  {
    id: 3,
    name: "Sunflower Bouquet",
    price: 449,
    image: flower3,
    description:
      "Bright and cheerful handmade sunflowers that bring happiness and warmth. Perfect for gifting and decorating your favourite space."
  },
  {
    id: 4,
    name: "Tulip Bouquet",
    price: 599,
    image: flower4,
    description:
      "An elegant handmade tulip bouquet with a charming look. A thoughtful gift to make your loved ones feel extra special."
  },
  {
    id: 5,
    name: "Lavender Bouquet",
    price: 549,
    image: flower5,
    description:
      "A beautiful lavender-inspired handmade bouquet with a soft and aesthetic appearance. Perfect for thoughtful gifting."
  },
  {
    id: 6,
    name: "White Flower Bouquet",
    price: 499,
    image: flower6,
    description:
      "A graceful white flower bouquet made by hand. Its minimal and elegant look makes it perfect for every occasion."
  }
];

function Flowers({ addToCart }) {
  const [addedProduct, setAddedProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    if (addToCart) {
      addToCart({
        ...product,
        category: "Flowers"
      });
    }

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <div className="flower-boutique">

      <style>{`
        .flower-boutique {
          background: #f8f6f0;
          color: #344234;
          min-height: 100vh;
          font-family: 'Trebuchet MS', Arial, sans-serif;
        }

        .flower-boutique * {
          box-sizing: border-box;
        }

        /* HERO */

        .flower-intro {
          padding: 65px 20px 45px;
          text-align: center;
          background: #f8f6f0;
        }

        .flower-intro-label {
          display: block;
          color: #849176;
          font-size: 10px;
          letter-spacing: 5px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .flower-intro h1 {
          font-family: Georgia, serif;
          font-size: clamp(40px, 5vw, 65px);
          font-weight: 400;
          margin: 0;
          line-height: 1.2;
        }

        .flower-intro h1 em {
          color: #899779;
          font-weight: 400;
        }

        .flower-intro p {
          max-width: 520px;
          margin: 20px auto 0;
          color: #85877d;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.9;
        }

        .flower-decoration {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          color: #899779;
          margin-top: 25px;
          font-size: 18px;
        }

        .flower-decoration span {
          height: 1px;
          width: 45px;
          background: #c8cebd;
        }

        /* COLLECTION */

        .flower-collection {
          max-width: 1200px;
          margin: auto;
          padding: 35px 30px 90px;
        }

        .flower-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          border-bottom: 1px solid #dfe1d7;
          padding-bottom: 22px;
          margin-bottom: 35px;
        }

        .flower-heading small {
          color: #899779;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .flower-heading h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          margin: 8px 0 0;
        }

        .flower-count {
          color: #85877d;
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* GRID */

        .flower-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px 25px;
        }

        .flower-card {
          background: white;
          border: 1px solid #ebe9e1;
          overflow: hidden;
          transition: .35s ease;
        }

        .flower-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(53,65,48,.09);
        }

        .flower-image {
          height: 320px;
          padding: 16px;
          background: #f0eee6;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .flower-image img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          transition: .6s ease;
        }

        .flower-card:hover .flower-image img {
          transform: scale(1.055);
        }

        .flower-view {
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

        .flower-card:hover .flower-view {
          opacity: 1;
          transform: translateY(0);
        }

        .flower-info {
          padding: 21px 20px 23px;
        }

        .flower-category {
          color: #899779;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .flower-info h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.4;
          margin: 9px 0 16px;
          min-height: 58px;
        }

        .flower-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          border-top: 1px solid #efeee8;
          padding-top: 16px;
        }

        .flower-price {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #53624d;
        }

        .flower-add {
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

        .flower-add:hover,
        .flower-add.added {
          background: #455540;
          border-color: #455540;
        }

        /* BANNER */

        .flower-banner {
          background: #e9ede3;
          text-align: center;
          padding: 65px 20px;
        }

        .flower-banner small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .flower-banner h2 {
          font-family: Georgia, serif;
          font-size: 39px;
          font-weight: 400;
          margin: 16px 0;
          color: #3c4a39;
        }

        .flower-banner h2 em {
          color: #849176;
        }

        .flower-banner p {
          color: #7e8577;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .flower-heart {
          color: #849176;
          font-size: 23px;
          margin-top: 15px;
        }

        /* POPUP */

        .flower-overlay {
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

        .flower-modal {
          width: 100%;
          max-width: 880px;
          max-height: 90vh;
          overflow-y: auto;
          background: #faf9f5;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          animation: flowerOpen .3s ease;
          box-shadow: 0 20px 70px rgba(0,0,0,.25);
        }

        @keyframes flowerOpen {
          from {
            opacity: 0;
            transform: translateY(15px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .flower-modal-image {
          background: #eeece3;
          min-height: 450px;
          padding: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flower-modal-image img {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: contain;
        }

        .flower-modal-content {
          padding: 55px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .flower-modal-content small {
          color: #849176;
          font-size: 9px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .flower-modal-content h2 {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          line-height: 1.3;
          margin: 18px 0;
          color: #344234;
        }

        .flower-modal-content p {
          color: #7c8177;
          font-family: Georgia, serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .flower-modal-price {
          font-family: Georgia, serif;
          font-size: 29px;
          color: #53624d;
          margin: 20px 0 25px;
        }

        .flower-modal-add {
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

        .flower-modal-add:hover,
        .flower-modal-add.added {
          background: #455540;
          border-color: #455540;
        }

        .flower-close {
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

        .flower-close:hover {
          background: #77866d;
          color: white;
        }

        /* TABLET */

        @media(max-width:900px) {
          .flower-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 25px 18px;
          }

          .flower-image {
            height: 290px;
          }
        }

        /* MOBILE */

        @media(max-width:600px) {
          .flower-intro {
            padding: 50px 15px 35px;
          }

          .flower-intro-label {
            font-size: 8px;
            letter-spacing: 3px;
          }

          .flower-intro h1 {
            font-size: 39px;
          }

          .flower-intro p {
            font-size: 13px;
          }

          .flower-collection {
            padding: 30px 13px 55px;
          }

          .flower-heading {
            align-items: center;
            margin-bottom: 23px;
          }

          .flower-heading h2 {
            font-size: 25px;
          }

          .flower-heading small {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .flower-count {
            font-size: 9px;
          }

          .flower-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 17px 10px;
          }

          .flower-image {
            height: 190px;
            padding: 9px;
          }

          .flower-info {
            padding: 13px 10px 14px;
          }

          .flower-category {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .flower-info h3 {
            font-size: 16px;
            min-height: 46px;
            margin: 7px 0 12px;
          }

          .flower-bottom-row {
            display: block;
            padding-top: 12px;
          }

          .flower-price {
            display: block;
            font-size: 19px;
            margin-bottom: 10px;
          }

          .flower-add {
            width: 100%;
            padding: 10px 5px;
            font-size: 8px;
          }

          .flower-view {
            display: none;
          }

          .flower-banner {
            padding: 48px 15px;
          }

          .flower-banner h2 {
            font-size: 29px;
          }

          .flower-banner p {
            font-size: 12px;
          }

          .flower-modal {
            grid-template-columns: 1fr;
            max-width: 400px;
          }

          .flower-modal-image {
            min-height: 250px;
            height: 250px;
            padding: 15px;
          }

          .flower-modal-content {
            padding: 25px 22px;
          }

          .flower-modal-content h2 {
            font-size: 27px;
            margin: 12px 0;
          }

          .flower-modal-content p {
            font-size: 13px;
          }

          .flower-modal-price {
            font-size: 23px;
            margin: 12px 0 18px;
          }
        }

        @media(max-width:350px) {
          .flower-grid {
            grid-template-columns: 1fr;
          }

          .flower-image {
            height: 260px;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="flower-intro">
        <span className="flower-intro-label">
          THE BEAUTY OF HANDMADE
        </span>

        <h1>
          Beautiful <em>Flower Creations</em>
        </h1>

        <p>
          Beautiful handmade flowers, crafted with love,
          care and creativity. Discover timeless bouquets
          made to make your special moments unforgettable.
        </p>

        <div className="flower-decoration">
          <span></span>
          ♡
          <span></span>
        </div>
      </section>

      {/* COLLECTION */}

      <section className="flower-collection">

        <div className="flower-heading">
          <div>
            <small>HANDCRAFTED WITH LOVE</small>
            <h2>Our Flower Collection</h2>
          </div>

          <span className="flower-count">
            06 UNIQUE PIECES
          </span>
        </div>

        <div className="flower-grid">

          {flowerProducts.map((product) => (
            <div className="flower-card" key={product.id}>

              <div
                className="flower-image"
                onClick={() => setSelectedProduct(product)}
                title="View product details"
              >
                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="flower-view">
                  VIEW DETAILS +
                </span>
              </div>

              <div className="flower-info">

                <span className="flower-category">
                  Handmade Flowers
                </span>

                <h3>{product.name}</h3>

                <div className="flower-bottom-row">

                  <span className="flower-price">
                    ₹{product.price}
                  </span>

                  <button
                    className={
                      addedProduct === product.id
                        ? "flower-add added"
                        : "flower-add"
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

      <section className="flower-banner">
        <small>A LITTLE PIECE OF HAPPINESS</small>

        <h2>
          Crafted with <em>Love</em>, Just for You
        </h2>

        <p>
          Every flower is handmade with patience and creativity.
          <br />
          Make your special moments bloom with handmade beauty.
        </p>

        <div className="flower-heart">♡</div>
      </section>

      {/* PRODUCT POPUP */}

      {selectedProduct && (
        <div
          className="flower-overlay"
          onClick={() => setSelectedProduct(null)}
        >

          <div
            className="flower-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="flower-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="flower-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="flower-modal-content">

              <small>HANDMADE WITH LOVE</small>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="flower-modal-price">
                ₹{selectedProduct.price}
              </div>

              <button
                className={
                  addedProduct === selectedProduct.id
                    ? "flower-modal-add added"
                    : "flower-modal-add"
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

export default Flowers;
