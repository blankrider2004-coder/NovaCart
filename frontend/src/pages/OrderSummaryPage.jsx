import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function OrderSummaryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const user = (() => {
    try {
      const u = JSON.parse(localStorage.getItem("user"));
      return u && u.email ? u : null;
    } catch {
      return null;
    }
  })();

  const passedOrder = location.state?.order;

  const [order, setOrder] = useState(passedOrder || null);
  const [loading, setLoading] = useState(!passedOrder);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    if (passedOrder) {
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(
          `http://localhost:3001/orders/${id}?userEmail=${user.email}`
        );

        if (!res.ok) {
          throw new Error("Order not found");
        }

        const data = await res.json();

        if (!data || !data.id || !Array.isArray(data.items)) {
          throw new Error("Invalid order data");
        }

        setOrder(data);
      } catch {
        setError("Unable to load this order.");
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, user, navigate, passedOrder]);

  if (loading) {
    return <p style={{ padding: "2rem" }}>Loading order...</p>;
  }

  if (error || !order) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>{error || "No order found"}</h2>
        <button
          onClick={() => navigate("/products")}
          style={{ marginTop: "1rem" }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Order Confirmed 🎉</h1>

      <p><strong>Transaction ID:</strong> {order.id}</p>
      <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
      <p>
        <strong>Total:</strong> ${Number(order.total).toFixed(2)}
      </p>

      <h3 style={{ marginTop: "1.5rem" }}>Items Purchased</h3>

      {order.items.length === 0 ? (
        <p>No items found for this order.</p>
      ) : (
        order.items.map(item => (
          <div
            key={item.cartId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "0.8rem",
              marginBottom: "0.6rem",
              background: "#fff",
              borderRadius: "10px",
            }}
          >
            <span>{item.name}</span>
            <strong>${Number(item.price).toFixed(2)}</strong>
          </div>
        ))
      )}

      <button
        onClick={() => navigate("/products")}
        style={{
          marginTop: "2rem",
          padding: "0.9rem 1.8rem",
          background: "#38d996",
          border: "none",
          borderRadius: "999px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderSummaryPage;
