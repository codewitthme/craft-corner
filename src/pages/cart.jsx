
import { useState } from "react";
import "./Cart.css";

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

  const phoneNumber = "9263292203";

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

      <h1>Your Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty 🤎</h2>
          <p>Add something beautiful to your cart!</p>
        </div>
      ) : (
        <>
          {/* Cart Products */}
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, -1)
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, 1)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong>
                ₹{item.price * item.quantity}
              </strong>

            </div>
          ))}

          {/* Customer Details */}
          <div style={{
            background: "#fffdf8",
            padding: "25px",
            borderRadius: "12px",
            marginTop: "30px",
            border: "1px solid #e5e5dc"
          }}>

            <h2 style={{
              color: "#354536",
              fontFamily: "Georgia, serif",
              marginBottom: "25px"
            }}>
              Delivery Information 📦
            </h2>

            <form
              id="checkoutForm"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(
                  whatsappLink,
                  "_blank"
                );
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

              {/* Shipping Location */}
              <div style={fieldStyle}>
                <label style={labelStyle}>
                  Delivery Location *
                </label>

                <select
                  style={inputStyle}
                  value={shippingLocation}
                  onChange={(e) =>
                    setShippingLocation(e.target.value)
                  }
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

          {/* Order Summary */}
          <div style={{
            background: "#f5f3ec",
            padding: "22px",
            borderRadius: "12px",
            marginTop: "20px",
            color: "#354536"
          }}>

            <h2>Order Summary</h2>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px"
            }}>
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px"
            }}>
              <span>Shipping Charges</span>
              <strong>
                {shippingLocation
                  ? `₹${shippingCharge}`
                  : "Select location"}
              </strong>
            </div>

            <hr />

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "15px",
              fontSize: "20px",
              fontWeight: "bold"
            }}>
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>

          </div>

          {/* WhatsApp Button */}
          <button
            type="submit"
            form="checkoutForm"
            disabled={!shippingLocation}
            style={{
              width: "100%",
              padding: "15px",
              marginTop: "25px",
              background: shippingLocation ? "#526b55" : "#a6afa3",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: shippingLocation ? "pointer" : "not-allowed"
            }}
          >
            Place Order on WhatsApp 💬
          </button>

        </>
      )}

    </div>
  );
}

export default Cart;
