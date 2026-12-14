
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
    padding: "13px",
    border: "1px solid #d9dfd3",
    borderRadius: "8px",
    background: "#fff",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none"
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
          padding: 60px 8%;
          background: #F7F4EC;
          color: #343B32;
          font-family: Arial, sans-serif;
        }

        .cart-page h1 {
          text-align: center;
          font-family: Georgia, serif;
          font-size: 38px;
          font-weight: 500;
          margin-bottom: 45px;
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
        }

        .cart-item:hover {
          box-shadow: 0 8px 20px rgba(52,59,50,0.06);
        }

        .cart-item img {
          width: 115px;
          height: 115px;
          object-fit: cover;
          border-radius: 3px;
        }

        .cart-details {
          flex: 1;
        }

        .cart-details h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: 500;
          color: #343B32;
          margin-bottom: 8px;
        }

        .cart-details p {
          color: #69765F;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .cart-item strong {
          color: #343B32;
          font-size: 17px;
        }

        .quantity {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 12px;
        }

        .quantity button {
          width: 30px;
          height: 30px;
          background: #87927A;
          color: white;
          border: none;
          cursor: pointer;
          font-size: 17px;
          border-radius: 3px;
        }

        .quantity span {
          color: #343B32;
          font-size: 14px;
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

        .cart-total {
          text-align: right;
          margin: 30px 0;
          padding: 22px;
          background: #EEEAE0;
          border-radius: 4px;
        }

        .cart-total h2 {
          font-family: Georgia, serif;
          color: #343B32;
          font-weight: 500;
          font-size: 25px;
        }

        .whatsapp-btn {
          display: block;
          width: 100%;
          margin: 25px 0 0;
          padding: 15px;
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

        .delivery-box {
          background: #fffdf8;
          padding: 25px;
          border-radius: 12px;
          margin-top: 30px;
          border: 1px solid #e5e5dc;
        }

        .delivery-box h2 {
          color: #354536;
          font-family: Georgia, serif;
          margin-bottom: 25px;
        }

        .order-summary {
          background: #f5f3ec;
          padding: 22px;
          border-radius: 12px;
          margin-top: 20px;
          color: #354536;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        .grand-total {
          display: flex;
          justify-content: space-between;
          margin-top: 15px;
          font-size: 20px;
          font-weight: bold;
        }

        @media (max-width: 600px) {
          .cart-page {
            padding: 40px 5%;
          }

          .cart-page h1 {
            font-size: 30px;
          }

          .cart-item {
            gap: 13px;
            padding: 13px;
            flex-wrap: wrap;
          }

          .cart-item img {
            width: 85px;
            height: 85px;
          }

          .cart-details h3 {
            font-size: 16px;
          }

          .cart-item strong {
            margin-left: auto;
          }

          .cart-total h2 {
            font-size: 21px;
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
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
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
                <label style={labelStyle}>Full Name *</label>
                <input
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
                <label style={labelStyle}>Email Address *</label>
                <input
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
                <label style={labelStyle}>Phone Number *</label>
                <input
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
                <label style={labelStyle}>Complete Address *</label>
                <textarea
                  style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }}
                  name="address"
                  placeholder="House no., Street, Area, Landmark"
                  value={customer.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>City *</label>
                <input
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
                <label style={labelStyle}>State *</label>
                <input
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
                <label style={labelStyle}>PIN Code *</label>
                <input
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
                <label style={labelStyle}>Delivery Location *</label>

                <select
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
