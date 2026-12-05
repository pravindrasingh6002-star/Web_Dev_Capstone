function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <div className="product-image">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="image-placeholder">🛍️</div>
        )}

        <span className="product-badge">Featured</span>
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category || "General"}
        </span>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description || "Discover this amazing product."}
        </p>

        <p className="stock-info">
          {product.stock > 0
            ? `${product.stock} items available`
            : "Out of stock"}
        </p>

        <div className="product-bottom">
          <span className="product-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>

          <button
            className="add-cart-btn"
            disabled={product.stock <= 0}
            onClick={() => onAddToCart(product)}
          >
            {product.stock > 0 ? "Add to Cart +" : "Sold Out"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;