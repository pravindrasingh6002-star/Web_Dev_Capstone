
import { useEffect, useState, useRef } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Auth from "./components/Auth";
import MyOrders from "./components/MyOrders";

function App() {
  const API_URL = import.meta.env.VITE_API_URL;

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");


  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopsphere_user")) || null;
    } catch {
      return null;
    }
  });

  const [showAuth, setShowAuth] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const cartRef = useRef(null);
  const productsPerPage = 4;


const fetchProducts = async () => {
  try {
    if (!API_URL) {
      throw new Error("VITE_API_URL is not configured.");
    }

    const response = await fetch(`${API_URL}/api/products`);

    if (!response.ok) {
      throw new Error(`Products API error: ${response.status}`);
    }

    const data = await response.json();

    setProducts(
      Array.isArray(data) ? data : data.products || []
    );

    setError("");
  } catch (err) {
    console.error("Products fetching error:", err);
    setError(err.message || "Cannot connect to server.");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      product.name?.toLowerCase().includes(search) ||
      product.brand?.toLowerCase().includes(search) ||
      product.description?.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesAvailability =
      !availableOnly || Number(product.stock) > 0;

    return matchesSearch && matchesCategory && matchesAvailability;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "low-high":
        return Number(a.price) - Number(b.price);
      case "high-low":
        return Number(b.price) - Number(a.price);
      case "newest":
        return (
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, availableOnly, sortBy]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const addToCart = (product) => {
    if (Number(product.stock) <= 0) {
      alert("Product is out of stock!");
      return;
    }

    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item._id === product._id
      );

      if (existing) {
        if (existing.quantity >= Number(product.stock)) {
          alert("Maximum stock limit reached!");
          return previousCart;
        }

        return previousCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) => {
        if (item._id !== id) return item;

        const originalProduct = products.find(
          (product) => product._id === id
        );

        if (
          originalProduct &&
          item.quantity >= Number(originalProduct.stock)
        ) {
          alert("Maximum stock limit reached!");
          return item;
        }

        return { ...item, quantity: item.quantity + 1 };
      })
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item._id !== id)
    );
  };

  const clearCart = () => setCart([]);

  const toggleCart = () => {
    setCartOpen((previous) => !previous);
  };

  const closeCart = () => setCartOpen(false);

  useEffect(() => {
    if (cartOpen) {
      const timer = setTimeout(() => {
        cartRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [cartOpen]);

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const chooseCategory = (category) => {
    setSelectedCategory(category);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setAvailableOnly(false);
    setSortBy("default");
    setCurrentPage(1);
  };

  const handleAuthSuccess = (data) => {
    if (!data.token || !data.user) {
      alert("Authentication response is incomplete.");
      return;
    }

    localStorage.setItem("shopsphere_token", data.token);
    localStorage.setItem(
      "shopsphere_user",
      JSON.stringify(data.user)
    );

    setUser(data.user);
    setShowAuth(false);

    alert(data.message || "Authentication successful!");
  };

  const handleLogout = () => {
    localStorage.removeItem("shopsphere_token");
    localStorage.removeItem("shopsphere_user");

    setUser(null);
    setShowProfile(false);
    setShowOrders(false);
    setCartOpen(false);

    alert("You have been logged out successfully!");
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const token = localStorage.getItem("shopsphere_token");

    if (!user || !token) {
      alert("Please login before proceeding to checkout.");
      setShowAuth(true);
      return;
    }

    if (checkoutLoading) return;

    setCheckoutLoading(true);

    try {
     const response = await fetch(`${API_URL}/api/orders`, {
     method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    items: cart.map((item) => ({
      productId: item._id,
      quantity: item.quantity,
    })),
  }),
});


      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order placement failed.");
      }

      setCart([]);
      setCartOpen(false);
      setShowProfile(false);
      setShowOrders(true);

      await fetchProducts();

      alert(data.message || "Order placed successfully!");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Checkout error:", err);
      alert(err.message || "Unable to place your order.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="app">

      {}
      <Navbar
        cartCount={cartCount}
        onCartClick={toggleCart}
        user={user}
        onLoginClick={() => setShowAuth(true)}
        onLogout={handleLogout}
      />

      {}
      {showAuth && (
        <Auth
          onClose={() => setShowAuth(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {}
      {user && (
        <section className="account-toolbar">
          <div className="account-welcome">
            Welcome, <strong>{user.name}</strong>
          </div>

          <div className="account-buttons">
            <button
              onClick={() => {
                setShowProfile((previous) => !previous);
                setShowOrders(false);
              }}
            >
              My Profile
            </button>

            <button
              onClick={() => {
                setShowOrders((previous) => !previous);
                setShowProfile(false);
              }}
            >
              My Orders
            </button>
          </div>

          {showProfile && (
            <div className="profile-card">
              <h3>My Profile</h3>

              <p>
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Account:</strong> Active
              </p>

              <button onClick={() => setShowProfile(false)}>
                Close
              </button>
            </div>
          )}
        </section>
      )}

      {}
      {showOrders && user && (
        <MyOrders
          token={localStorage.getItem("shopsphere_token")}
          onBack={() => setShowOrders(false)}
        />
      )}

      {}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            WELCOME TO SHOPSPHERE
          </span>

          <h1>
            Discover Your
            <br />
            <span>Next Favorite</span>
          </h1>

          <p>
            Explore amazing products, discover great deals,
            and enjoy a seamless online shopping experience.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="hero-btn">
              Shop Now →
            </a>

            <a href="#categories" className="secondary-btn">
              Explore Categories
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>{products.length}+</h3>
              <p>Products</p>
            </div>

            <div>
              <h3>Easy</h3>
              <p>Shopping</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Online Access</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <span>🛍️</span>
          </div>

          <div className="floating-card card-one">
            ✨ Trending Products
          </div>

          <div className="floating-card card-two">
            🛒 Easy Shopping
          </div>
        </div>
      </section>

      {}
      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-label">
              SHOP BY CATEGORY
            </span>
            <h2>Explore Categories</h2>
          </div>
        </div>

        <div className="category-grid">
          <button
            className={`category-card ${
              selectedCategory === "Fashion" ? "selected-category" : ""
            }`}
            onClick={() => chooseCategory("Fashion")}
          >
            <span className="category-icon purple">👕</span>
            <h3>Fashion</h3>
            <p>Style & clothing</p>
          </button>

          <button
            className={`category-card ${
              selectedCategory === "Electronics" ? "selected-category" : ""
            }`}
            onClick={() => chooseCategory("Electronics")}
          >
            <span className="category-icon blue">💻</span>
            <h3>Electronics</h3>
            <p>Technology & gadgets</p>
          </button>

          <button
            className={`category-card ${
              selectedCategory === "Home" ? "selected-category" : ""
            }`}
            onClick={() => chooseCategory("Home")}
          >
            <span className="category-icon pink">🏠</span>
            <h3>Home</h3>
            <p>Home essentials</p>
          </button>

          <button
            className={`category-card ${
              selectedCategory === "Accessories" ? "selected-category" : ""
            }`}
            onClick={() => chooseCategory("Accessories")}
          >
            <span className="category-icon orange">🎒</span>
            <h3>Accessories</h3>
            <p>Everyday accessories</p>
          </button>

          <button
            className={`category-card ${
              selectedCategory === "Footwear" ? "selected-category" : ""
            }`}
            onClick={() => chooseCategory("Footwear")}
          >
            <span className="category-icon blue">👟</span>
            <h3>Footwear</h3>
            <p>Shoes & sneakers</p>
          </button>
        </div>
      </section>

      {}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="section-label">
              OUR COLLECTION
            </span>
            <h2>Explore Products</h2>
            <p className="section-subtitle">
              Find exactly what you're looking for.
            </p>
          </div>

          <span className="product-count">
            {sortedProducts.length} Products Found
          </span>
        </div>

        {}
        <div className="product-toolbar">
          <div className="search-box">
            <span className="search-icon">🔍</span>

            <input
              type="search"
              placeholder="Search products, brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />

            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="filter-control">
            <label htmlFor="category-filter">Category</label>

            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-control">
            <label htmlFor="sort-filter">Sort By</label>

            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>

          <label className="availability-filter">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
            />
            <span>In Stock Only</span>
          </label>

          <button
            className="reset-filters-btn"
            onClick={resetFilters}
          >
            ↻ Reset
          </button>
        </div>

        {loading && (
          <div className="status-message">
            <div className="loader"></div>
            Loading products...
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="empty-products">
            <span>🛍️</span>
            <h3>No products available</h3>
            <p>Add products to your MongoDB database.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            {currentProducts.length > 0 ? (
              <div className="product-grid">
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-products">
                <span>🔎</span>
                <h3>No matching products found</h3>
                <p>Try another search or change your filters.</p>

                <button
                  className="reset-filters-btn"
                  onClick={resetFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                  className="pagination-btn"
                >
                  ← Previous
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`pagination-number ${
                      currentPage === page ? "active" : ""
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(currentPage + 1)}
                  className="pagination-btn"
                >
                  Next →
                </button>
              </div>
            )}

            <p className="pagination-info">
              Showing{" "}
              {sortedProducts.length === 0 ? 0 : startIndex + 1}
              {" - "}
              {Math.min(
                startIndex + productsPerPage,
                sortedProducts.length
              )}
              {" of "}
              {sortedProducts.length} products
            </p>
          </>
        )}
      </section>

      {}
      <section
        className={`cart-section ${
          cartOpen ? "cart-visible" : "cart-hidden"
        }`}
        id="cart"
        ref={cartRef}
      >
        <div className="cart-container">
          <div className="cart-header">
            <div>
              <span className="section-label">
                YOUR SHOPPING
              </span>
              <h2>Shopping Cart ({cartCount})</h2>
            </div>

            <button
              className="close-cart-btn"
              onClick={closeCart}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 && (
            <div className="empty-cart">
              <span className="empty-cart-icon">🛒</span>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started.</p>

              <a
                href="#products"
                className="continue-shopping-btn"
                onClick={closeCart}
              >
                Continue Shopping
              </a>
            </div>
          )}

          {cart.length > 0 && (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item._id}>
                    <div className="cart-item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <span>🛍️</span>
                      )}
                    </div>

                    <div className="cart-item-details">
                      <span className="cart-item-category">
                        {item.category}
                      </span>

                      <h3>{item.name}</h3>

                      <p>
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </p>

                      <div className="quantity-controls">
                        <button
                          onClick={() => decreaseQuantity(item._id)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(item._id)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-right">
                      <strong>
                        ₹
                        {(
                          Number(item.price) * item.quantity
                        ).toLocaleString("en-IN")}
                      </strong>

                      <button
                        className="remove-item-btn"
                        onClick={() => removeFromCart(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  className="clear-cart-btn"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>

              {}
              <div className="cart-summary">
                <h3>Order Summary</h3>

                <div className="summary-row">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free-shipping">Free</span>
                </div>

                <hr />

                <div className="summary-total">
                  <span>Total</span>
                  <strong>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </strong>
                </div>

                <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                >
                  {checkoutLoading
                    ? "Placing Order..."
                    : "Place Order →"}
                </button>

                <p className="checkout-note">
                  Secure and convenient shopping.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="logo-icon">S</span>
              ShopSphere
            </a>

            <p>
              Your destination for a simple and enjoyable
              online shopping experience.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h3>Quick Links</h3>
              <a href="/">Home</a>
              <a href="#products">Products</a>
              <a href="#categories">Categories</a>
            </div>

            <div>
              <h3>Shopping</h3>
              <a href="#products">Explore Products</a>
              <button onClick={toggleCart}>My Cart</button>
              {user && (
                <button
                  onClick={() => {
                    setShowOrders(true);
                    setShowProfile(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  My Orders
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ShopSphere. All rights reserved.</p>
          <p>Built with React, Node.js & MongoDB</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
