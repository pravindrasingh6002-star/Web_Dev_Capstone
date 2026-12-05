
import { useEffect, useState } from "react";

function MyOrders({ token, onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(
         `${import.meta.env.VITE_API_URL}/api/orders/myorders`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load orders.");
        }

        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  return (
    <section className="my-orders">
      <button className="back-btn" onClick={onBack}>
        ← Back to Shopping
      </button>

      <h2>My Orders</h2>
      <p className="orders-subtitle">
        View your ShopSphere purchase history.
      </p>

      {loading && <p>Loading your orders...</p>}

      {error && <p className="orders-error">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <div className="empty-orders">
          <span>📦</span>
          <h3>No orders yet</h3>
          <p>Your orders will appear here after checkout.</p>
        </div>
      )}

      {!loading && !error && orders.map((order) => (
        <div className="order-card" key={order._id}>
          <div className="order-header">
            <div>
              <h3>Order #{order._id.slice(-8)}</h3>
              <p>
                {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>

            <span className="order-status">
              {order.status}
            </span>
          </div>

          <div className="order-items">
            {order.items.map((item, index) => (
              <div className="order-item" key={`${order._id}-${index}`}>
                <span>{item.name} × {item.quantity}</span>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="order-total">
            Total: ₹{Number(order.totalAmount).toLocaleString("en-IN")}
          </div>
        </div>
      ))}
    </section>
  );
}

export default MyOrders;
