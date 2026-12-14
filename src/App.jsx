
import { useState, useEffect } from "react";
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

  // Cart data load from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("craftCornerCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  // Save cart whenever cart changes
  useEffect(() => {
    localStorage.setItem("craftCornerCart", JSON.stringify(cart));
  }, [cart]);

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
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) =>
          item.id === product.id &&
          item.category === product.category
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id &&
          item.category === product.category
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevCart,
        { ...product, quantity: 1 }
      ];
    });

    alert("Product added to cart!");
  };

  // Update Quantity
  const updateQuantity = (id, change, category) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id &&
          (category === undefined || item.category === category)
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
  const removeFromCart = (id, category) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.id === id &&
            (category === undefined || item.category === category))
      )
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

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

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
