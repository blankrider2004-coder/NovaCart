import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      user = JSON.parse(storedUser);
    }
  } catch (err) {
    console.error("Invalid user in localStorage:", err);
    user = null;
  }

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSearch = e => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    setSearchTerm("");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "#0f172a",
        color: "white",
      }}
    >
      {/* Logo */}
      <Link
        to="/products"
        style={{
          color: "white",
          fontSize: "1.4rem",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        NovaCart
      </Link>

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          background: "#1e293b",
          padding: "0.3rem",
          borderRadius: "999px",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            padding: "0.4rem 0.8rem",
            width: "180px",
          }}
        />
        <button
        type="submit"
        style={{
          background: "#38d996",
          border: "none",
          borderRadius: "999px",
          padding: "0.4rem 0.9rem",
          fontWeight: 700,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "0.3rem",
          }}
          >
            🔍 <span style={{ fontSize: "0.9rem" }}>Search</span>
            </button>

      </form>

      <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
        <Link to="/products" style={{ color: "white" }}>
          Products
        </Link>

        <Link to="/cart" style={{ color: "white" }}>
          Cart
        </Link>

        {user ? (
          <>
            <span
              onClick={() => navigate("/dashboard")}
              style={{
                cursor: "pointer",
                fontWeight: 600,
                color: "#38d996",
              }}
            >
              {user.name}
            </span>

            <button
              onClick={logout}
              style={{
                background: "#ef4444",
                border: "none",
                borderRadius: "999px",
                padding: "0.4rem 0.9rem",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "white" }}>
              Login
            </Link>
            <Link to="/signup" style={{ color: "white" }}>
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
