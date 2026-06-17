import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function WishlistPage() {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:3001/wishlist?userEmail=${user.email}`)
      .then(res => res.json())
      .then(setWishlist);
  }, [navigate, user]);

  const removeItem = async (wishlistId) => {
    await fetch(`http://localhost:3001/wishlist/${wishlistId}`, {
      method: "DELETE",
    });

    setWishlist(prev => prev.filter(w => w.wishlistId !== wishlistId));
  };

  return (
    <div style={{ padding: "3rem", background: "#f8fafc", minHeight: "100vh" }}>
      <h1>Your Wishlist </h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "2rem",
            marginTop: "2rem",
          }}
        >
          {wishlist.map(item => (
            <div
              key={item.wishlistId}
              style={{
                background: "#fff",
                borderRadius: "14px",
                padding: "1.2rem",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100%", borderRadius: "10px" }}
              />

              <h3>{item.name}</h3>
              <p style={{ fontWeight: 700 }}>${item.price}</p>

              <button
                onClick={() => navigate(`/product/${item.id}`)}
                style={btn("#0d6efd")}
              >
                View
              </button>

              <button
                onClick={() => removeItem(item.wishlistId)}
                style={btn("#ef4444")}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const btn = (bg) => ({
  width: "100%",
  marginTop: "0.5rem",
  padding: "0.6rem",
  borderRadius: "8px",
  border: "none",
  background: bg,
  color: "white",
  cursor: "pointer",
  fontWeight: 600,
});

export default WishlistPage;
