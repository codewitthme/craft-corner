
import { useState } from "react";

function Cart({
  cart,
  updateQuantity,
  removeFromCart,
  shippingCharge,
  shippingLocation,
  setShippingLocation,
  subtotal,
  grandTotal
}) {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const phoneNumber = "919263292203";

  const orderMessage = `
Hello craft.corner.08! 🤎

NEW ORDER DETAILS

CUSTOMER INFORMATION
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}

DELIVERY ADDRESS
Address: ${customer.address}
City: ${customer.city}
State: ${customer.state}
PIN Code: ${customer.pincode}

PRODUCT DETAILS
${cart.map((item) =>
    `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
  ).join("\n")}

Subtotal: ₹${subtotal}
Shipping: ₹${shippingCharge}
Grand Total: ₹${grandTotal}

Thank you for choosing craft.corner.08! 🌸
`;

  const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderMessage)}`;

  const inputStyle = {
    width: "100%",
    padding: "13px 14px",
    border: "1px solid #d9dfd3",
    borderRadius: "8px",
    background: "#fff",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
    color: "#354536",
    fontFamily: "Arial, sans-serif"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#354536",
    fontWeight: "600",
    fontSize: "14px"
  };

  const fieldStyle = {
    marginBottom: "18px"
  };

  return (
    <div className="cart-page">

      <style>{`
        .cart-page {
          min-height: 100vh;
          width: 100%;
          padding: 60px 8%;
          background: #F7F4EC;
          color: #343B32;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .cart-page *,
        .cart-page *::before,
        .cart-page *::after {
          box-sizing: border-box;
        }

        .cart-page h1 {
          text-align: center;
          font-family: Georgia, serif;
          font-size: 38px;
          font-weight: 500;
          margin: 0 0 45px;
          color: #343B32;
        }

        .empty-cart {
          text-align: center;
          background: #FAF9F5;
          border: 1px solid #E6E1D6;
          padding: 65px 20px;
          max-width: 650px;
          margin: auto;
          border-radius: 5px;
        }

        .empty-cart h2 {
          font-family: Georgia, serif;
          font-weight: 500;
          color: #69765F;
          margin-bottom: 12px;
        }

        .empty-cart p {
          color: #77796F;
          font-size: 14px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 25px;
          background: #FAF9F5;
          border: 1px solid #E6E1D6;
          padding: 22px;
          margin-bottom: 18px;
          border-radius: 5px;
          transition: 0.3s;
          min-width: 0;
        }

        .cart-item:hover {
          box-shadow: 0 8px 20px rgba(52,59,50,0.06);
        }

        .cart-item img {
          width: 115px;
          height: 115px;
          flex-shrink: 0;
          object-fit: cover;
          border-radius: 3px;
        }

        .cart-details {
          flex: 1;
          min-width: 0;
        }

        .cart-details h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: 500;
          color: #343B32;
          margin: 0 0 8px;
          overflow-wrap: anywhere;
        }

        .cart-details p {
          color: #69765F;
          font-weight: 600;
          margin: 0 0 14px;
        }

        .cart-item > strong {
          color: #343B32;
          font-size: 17px;
          white-space: nowrap;
        }

        .quantity {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 12px;
        }

        .quantity button {
          width: 34px;
          height: 34px;
          background: #87927A;
          color: white;
          border: none;
          cursor: pointer;
          font-size: 18px;
          border-radius: 4px;
          transition: .2s;
        }

        .quantity button:hover {
          background: #526b55;
        }

        .quantity span {
          color: #343B32;
          font-size: 14px;
          min-width: 15px;
          text-align: center;
        }

        .remove-btn {
          background: transparent;
          border: none;
          color: #9B6F64;
          cursor: pointer;
          font-size: 12px;
          padding: 0;
          text-decoration: underline;
        }

        .delivery-box {
          background: #fffdf8;
          padding: 28px;
          border-radius: 12px;
          margin-top: 30px;
          border: 1px solid #e5e5dc;
        }

        .delivery-box h2 {
          color: #354536;
          font-family: Georgia, serif;
          margin: 0 0 25px;
          font-size: 25px;
        }

        .cart-input:focus,
        .cart-select:focus {
          border-color: #87927A !important;
          box-shadow: 0 0 0 3px rgba(135,146,122,.12);
        }

        .order-summary {
          background: #f5f3ec;
          padding: 25px;
          border-radius: 12px;
          margin-top: 20px;
          color: #354536;
        }

        .order-summary h2 {
          font-family: Georgia, serif;
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 22px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 15px;
        }

        .summary-row strong {
          white-space: nowrap;
        }

        .order-summary hr {
          border: none;
          border-top: 1px solid #d9dfd3;
          margin: 18px 0;
        }

        .grand-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 15px;
          font-size: 21px;
          font-weight: bold;
        }

        .whatsapp-btn {
          display: block;
          width: 100%;
          margin: 25px 0 0;
          padding: 16px;
          background: #526b55;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .whatsapp-btn:hover {
          background: #69765F;
        }

        .whatsapp-btn:disabled {
          background: #a6afa3;
          cursor: not-allowed;
        }

        @media(max-width: 900px) {
          .cart-page {
            padding: 45px 5%;
          }
        }

        @media(max-width: 600px) {
          .cart-page {
            padding: 35px 13px 50px;
          }

          .cart-page h1 {
            font-size: 29px;
            margin-bottom: 30px;
          }

          .empty-cart {
            padding: 45px 15px;
          }

          .cart-item {
            display: grid;
            grid-template-columns: 82px minmax(0, 1fr);
            gap: 12px;
            padding: 13px;
            align-items: start;
          }

          .cart-item img {
            width: 82px;
            height: 95px;
            grid-row: span 2;
          }

          .cart-details h3 {
            font-size: 16px;
            line-height: 1.4;
          }

          .cart-details p {
            font-size: 14px;
            margin-bottom: 10px;
          }

          .quantity {
            gap: 12px;
            margin-bottom: 10px;
          }

          .quantity button {
            width: 32px;
            height: 32px;
          }

          .cart-item > strong {
            grid-column: 2;
            font-size: 15px;
            justify-self: start;
          }

          .delivery-box {
            padding: 19px 14px;
            margin-top: 23px;
            border-radius: 9px;
          }

          .delivery-box h2 {
            font-size: 22px;
            margin-bottom: 20px;
          }

          .delivery-box input,
          .delivery-box textarea,
          .delivery-box select {
            font-size: 14px !important;
          }

          .order-summary {
            padding: 19px 15px;
            margin-top: 18px;
          }

          .order-summary h2 {
            font-size: 22px;
          }

          .summary-row {
            font-size: 14px;
          }

          .grand-total {
            font-size: 19px;
          }

          .whatsapp-btn {
            padding: 15px 10px;
            font-size: 14px;
            margin-top: 20px;
          }
        }

        @media(max-width: 350px) {
          .cart-page {
            padding-left: 9px;
            padding-right: 9px;
          }

          .cart-item {
            grid-template-columns: 70px minmax(0, 1fr);
            gap: 9px;
            padding: 10px;
          }

          .cart-item img {
            width: 70px;
            height: 85px;
          }

          .cart-details h3 {
            font-size: 14px;
          }

          .delivery-box {
            padding: 16px 11px;
          }

          .grand-total {
            font-size: 17px;
          }
        }
      `}</style>

      <h1>Your Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty 🤎</h2>
          <p>Add something beautiful to your cart!</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={`${item.category || ""}-${item.id}`}>
              <img src={item.image} alt={item.name} />

              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="quantity">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="delivery-box">
            <h2>Delivery Information 📦</h2>

            <form
              id="checkoutForm"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(whatsappLink, "_blank", "noopener,noreferrer");
              }}
            >
              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-name">
                  Full Name *
                </label>
                <input
                  id="customer-name"
                  className="cart-input"
                  style={inputStyle}
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={customer.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-email">
                  Email Address *
                </label>
                <input
                  id="customer-email"
                  className="cart-input"
                  style={inputStyle}
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={customer.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-phone">
                  Phone Number *
                </label>
                <input
                  id="customer-phone"
                  className="cart-input"
                  style={inputStyle}
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit mobile number"
                  value={customer.phone}
                  onChange={handleChange}
                  pattern="[6-9][0-9]{9}"
                  maxLength="10"
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-address">
                  Complete Address *
                </label>
                <textarea
                  id="customer-address"
                  className="cart-input"
                  style={{
                    ...inputStyle,
                    minHeight: "90px",
                    resize: "vertical"
                  }}
                  name="address"
                  placeholder="House no., Street, Area, Landmark"
                  value={customer.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-city">
                  City *
                </label>
                <input
                  id="customer-city"
                  className="cart-input"
                  style={inputStyle}
                  type="text"
                  name="city"
                  placeholder="Enter your city"
                  value={customer.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-state">
                  State *
                </label>
                <input
                  id="customer-state"
                  className="cart-input"
                  style={inputStyle}
                  type="text"
                  name="state"
                  placeholder="Enter your state"
                  value={customer.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="customer-pincode">
                  PIN Code *
                </label>
                <input
                  id="customer-pincode"
                  className="cart-input"
                  style={inputStyle}
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN code"
                  value={customer.pincode}
                  onChange={handleChange}
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="shipping-location">
                  Delivery Location *
                </label>

                <select
                  id="shipping-location"
                  className="cart-select"
                  style={inputStyle}
                  value={shippingLocation}
                  onChange={(e) => setShippingLocation(e.target.value)}
                  required
                >
                  <option value="">Select location</option>
                  <option value="lucknow">Lucknow - ₹80</option>
                  <option value="up">Other UP Cities - ₹120</option>
                  <option value="other">Other States - ₹180</option>
                </select>
              </div>
            </form>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping Charges</span>
              <strong>
                {shippingLocation ? `₹${shippingCharge}` : "Select location"}
              </strong>
            </div>

            <hr />

            <div className="grand-total">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            form="checkoutForm"
            disabled={!shippingLocation}
            className="whatsapp-btn"
          >
            Place Order on WhatsApp 💬
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
