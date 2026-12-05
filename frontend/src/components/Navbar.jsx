function Navbar({
  cartCount,
  onCartClick,
  user,
  onLoginClick,
  onLogout,
}) {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {}
        <a href="/" className="logo">
          <span className="logo-icon">S</span>
          ShopSphere
        </a>

        {}
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
        </div>

        {}
        <div className="nav-actions">

          {}
          <button
            className="cart-btn"
            onClick={onCartClick}
            title="Open Shopping Cart"
          >
            🛒
            <span>Cart</span>
            <span className="cart-count">
              {cartCount}
            </span>
          </button>

          {}
          {user ? (
            <div className="user-actions">
              <span className="user-greeting">
                Hi, {user.name}
              </span>

              <button
                className="login-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              className="login-btn"
              onClick={onLoginClick}
            >
              Login
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
