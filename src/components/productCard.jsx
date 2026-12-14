
function ProductCard({ product, addToCart }) {
  return (
    <div
      style={{
        background: "#fffdf8",
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid #e9e5da",
        boxShadow: "0 4px 15px rgba(53,69,54,0.07)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(53,69,54,0.13)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 4px 15px rgba(53,69,54,0.07)";
      }}
    >
      {/* Product Image */}
      <div
        style={{
          width: "100%",
          height: "250px",
          background: "#f2eee5",
          overflow: "hidden",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Product Details */}
      <div
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <p
          style={{
            color: "#82917a",
            fontSize: "12px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            margin: "0 0 9px",
          }}
        >
          {product.category}
        </p>

        <h3
          style={{
            color: "#354536",
            fontSize: "20px",
            fontFamily: "Georgia, serif",
            margin: "0 0 10px",
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            color: "#77796e",
            fontSize: "13px",
            lineHeight: "1.6",
            margin: "0 0 18px",
            flex: 1,
          }}
        >
          {product.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            marginTop: "auto",
          }}
        >
          <span
            style={{
              color: "#354536",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            ₹{product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            style={{
              background: "#526b55",
              color: "#fffdf8",
              border: "none",
              padding: "11px 15px",
              borderRadius: "7px",
              fontSize: "13px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Add to Cart +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
