import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const navigate = useNavigate();

  const user = (() => {
    try {
      const u = JSON.parse(localStorage.getItem("user"));
      return u && u.email ? u : null;
    } catch {
      return null;
    }
  })();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    fetch(`http://localhost:3001/cart?userEmail=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setCart(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user, navigate]);

  const total = cart
    .reduce((sum, item) => sum + Number(item.price || 0), 0)
    .toFixed(2);

  const placeOrder = async () => {
    if (!user || !user.email) {
      alert("Session expired. Please log in again.");
      localStorage.removeItem("user");
      navigate("/login");
      return;
    }

    if (cart.length === 0 || placing) {
      alert("Your cart is empty.");
      return;
    }

    setPlacing(true);

    try {
      const res = await fetch("http://localhost:3001/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: user.email }),
      });

      const data = await res.json();

      if (!data.success || !data.order || !data.order.id) {
        throw new Error("Invalid checkout response");
      }

      navigate(`/order-summary/${data.order.id}`, {
        state: { order: data.order }
      });

      await fetch("http://localhost:3001/cart/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: user.email }),
      });

    } catch {
      alert("Checkout failed. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return <p style={{ padding: "2rem" }}>Loading checkout...</p>;
  }

  return (
    <div style={{ padding: "2.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div
              key={item.cartId}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "1rem",
                marginBottom: "0.7rem",
                background: "#fff",
                borderRadius: "12px",
              }}
            >
              <span>{item.name}</span>
              <strong>${Number(item.price).toFixed(2)}</strong>
            </div>
          ))}

          <h2>Total: ${total}</h2>

          <button
            onClick={placeOrder}
            disabled={placing}
            style={{
              marginTop: "1.4rem",
              padding: "0.9rem 2rem",
              background: "#38d996",
              borderRadius: "999px",
              border: "none",
              fontWeight: 700,
              opacity: placing ? 0.6 : 1,
              cursor: "pointer",
            }}
          >
            {placing ? "Placing Order..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
}

export default CheckoutPage;
