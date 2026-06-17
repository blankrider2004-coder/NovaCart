import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:3001/cart?userEmail=${user.email}`)
      .then(res => res.json())
      .then(setCart);
  }, [navigate, user]);

  const removeItem = async (cartId) => {
    await fetch(`http://localhost:3001/cart/${cartId}`, {
      method: "DELETE"
    });

    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const total = cart.reduce((sum, i) => sum + Number(i.price), 0).toFixed(2);

  return (
    <div style={{ padding: "2.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Your Cart</h1>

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
                padding: "1.2rem",
                marginBottom: "1rem",
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.06)"
              }}
            >
              <div>
                <strong>{item.name}</strong>
                <p>${item.price}</p>
              </div>

              <button
                onClick={() => removeItem(item.cartId)}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ${total}</h2>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              marginTop: "1.5rem",
              padding: "0.8rem 2rem",
              background: "#38d996",
              borderRadius: "999px",
              border: "none",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default CartPage;
