
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/navbar";
import Footer from "./components/footer.jsx";

import Home from "./pages/home";
import Flowers from "./pages/flowers";
import Earrings from "./pages/earrings";
import Resin from "./pages/resin";
import Keychains from "./pages/keychains";
import About from "./pages/about";
import Contact from "./pages/contact";
import Products from "./pages/products";
import Cart from "./pages/cart";
import ClayArt from "./pages/clayart";

function App() {
  const [cart, setCart] = useState([]);

  // Shipping Location
  const [shippingLocation, setShippingLocation] = useState("");

  // Shipping Charges
  const shippingCharge =
    shippingLocation === "lucknow"
      ? 80
      : shippingLocation === "up"
      ? 120
      : shippingLocation === "other"
      ? 180
      : 0;

  // Subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Grand Total
  const grandTotal = subtotal + shippingCharge;

  // Add Product to Cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ];
    });

    alert("Product added to cart!");
  };

  // Update Quantity
  const updateQuantity = (id, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + change
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Product
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // Cart Count
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar cartCount={cartCount} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Products addToCart={addToCart} />}
        />

        <Route
          path="/flowers"
          element={<Flowers addToCart={addToCart} />}
        />

        <Route
          path="/earrings"
          element={<Earrings addToCart={addToCart} />}
        />

        <Route
          path="/resin"
          element={<Resin addToCart={addToCart} />}
        />

        <Route
          path="/clayart"
          element={<ClayArt addToCart={addToCart} />}
        />

        <Route
          path="/keychains"
          element={<Keychains addToCart={addToCart} />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              shippingCharge={shippingCharge}
              shippingLocation={shippingLocation}
              setShippingLocation={setShippingLocation}
              subtotal={subtotal}
              grandTotal={grandTotal}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
