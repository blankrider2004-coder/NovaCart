import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboardPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [orders, setOrders] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [allUsers, setAllUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: "",
    password: "",
    role: "user",
    email: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }

    setUser(storedUser);

    fetch(`http://localhost:3001/cart?userEmail=${storedUser.email}`)
      .then((res) => res.json())
      .then((data) => setCartCount(Array.isArray(data) ? data.length : 0));

    fetch(`http://localhost:3001/wishlist?userEmail=${storedUser.email}`)
      .then((res) => res.json())
      .then((data) => setWishlistCount(Array.isArray(data) ? data.length : 0));

    fetch(`http://localhost:3001/orders?userEmail=${storedUser.email}`)
      .then((res) => res.json())
      .then(setOrders)
      .finally(() => setLoading(false));

    if (storedUser.role === "admin") {
      fetch(`http://localhost:3001/admin/users?userEmail=${storedUser.email}`)
        .then((res) => res.json())
        .then(setAllUsers);
    }
    const updateWishlistCount = () => {
  fetch(`http://localhost:3001/wishlist?userEmail=${storedUser.email}`)
    .then(res => res.json())
    .then(data => setWishlistCount(Array.isArray(data) ? data.length : 0));
};

updateWishlistCount();
window.addEventListener("wishlistUpdated", updateWishlistCount);

return () => {
  window.removeEventListener("wishlistUpdated", updateWishlistCount);
};

  }, [navigate]);

  const handleDeleteUser = (email) => {
    fetch(`http://localhost:3001/admin/delete-user`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: user.email, email }),
    }).then(() => {
      setAllUsers((prevUsers) => prevUsers.filter((user) => user.email !== email));
    });
  };

  const handleAddUser = async () => {
    const { name, password, role, email } = newUserData;
    if (!name || !password || !email) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/admin/create-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          email,
          password,
          name,
          role,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setAllUsers((prevUsers) => [...prevUsers, data.user]);
        setShowModal(false);
      } else {
        alert(data.message || "Error creating user");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to the backend. Please try again later.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUserData((prevData) => ({ ...prevData, [name]: value }));
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const primaryMint = "#38d996";
  const darkMint = "#17b978";
  const lightBg = "#f4f7f6";

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.6rem",
    boxShadow: "0 12px 30px rgba(15, 52, 67, 0.08)",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: lightBg }}>
      <aside
        style={{
          width: "260px",
          background:
            "linear-gradient(180deg, #38d996 0%, #1abc9c 40%, #0f766e 100%)",
          color: "white",
          padding: "2rem 1.6rem",
        }}
      >
        <h2>NovaCart</h2>

        <SidebarLink label="Dashboard" onClick={() => navigate("/dashboard")} />
        <SidebarLink label="Products" onClick={() => navigate("/products")} />
        <SidebarLink label="Cart" onClick={() => navigate("/cart")} />
        <SidebarLink label="Logout" onClick={logout} />
      </aside>

      <main style={{ flex: 1, padding: "2.5rem" }}>
        <h1>
          Welcome back, <span style={{ color: darkMint }}>{user?.name}</span> 👋
        </h1>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            marginTop: "2rem",
            maxWidth: "900px",
          }}
        >
          <StatCard label="Orders Placed" value={orders.length} accent="#0ea5e9" />
          <StatCard
            label="Items in Cart"
            value={cartCount}
            accent={primaryMint}
            onClick={() => navigate("/cart")}
          />
          <StatCard label="Wishlist" value={wishlistCount} accent="#f97316" onClick={() => navigate("/wishList")}/>
        </section>

        <section style={{ marginTop: "3rem", maxWidth: "900px" }}>
          <h2>Your Orders</h2>

          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                style={{ ...cardStyle, marginBottom: "1rem" }}
              >
                <p>
                  <strong>Transaction ID:</strong> {order.id}
                </p>
                <p>
                  <strong>Total:</strong> ${order.total.toFixed(2)}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(order.date).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </section>

        {user?.role === "admin" && (
          <section style={{ marginTop: "3rem", maxWidth: "900px" }}>
            <h2>Manage Users</h2>

            <div
              style={{
                background: "#ffffff",
                padding: "1.6rem",
                borderRadius: "12px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
              }}
            >
              <h3>Total Users: {allUsers.length}</h3>
              {allUsers.length === 0 ? (
                <p>No users found.</p>
              ) : (
                <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                  <ul style={{ padding: "0", listStyleType: "none" }}>
                    {allUsers.map((user) => (
                      <li
                        key={user.id}
                        style={{
                          marginBottom: "1rem",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "10px",
                          background:
                            user.role === "admin"
                              ? "linear-gradient(135deg, #80d0ff 0%, #4063a7ff 100%)"
                              : "linear-gradient(135deg, #61b397ff 0%, #e0e4e8 100%)",
                          borderRadius: "8px",
                          boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
                        }}
                      >
                        <span style={{ fontWeight: "600" }}>{user.name}</span>
                        <button
                          onClick={() => handleDeleteUser(user.email)}
                          style={{
                            background: "#ef4444",
                            color: "white",
                            border: "none",
                            padding: "0.4rem 1rem",
                            borderRadius: "8px",
                            cursor: "pointer",
                            transition: "background 0.3s ease",
                          }}
                          onMouseEnter={(e) => e.target.style.background = "#dc2626"}
                          onMouseLeave={(e) => e.target.style.background = "#ef4444"}
                        >
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowModal(true)}
              style={{
                padding: "0.8rem 2rem",
                background: primaryMint,
                color: "#064e3b",
                borderRadius: "12px",
                border: "none",
                fontWeight: 600,
                marginTop: "1.5rem",
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
              onMouseEnter={(e) => e.target.style.background = "#2d9375"}
              onMouseLeave={(e) => e.target.style.background = "#38d996"}
            >
              Add New User
            </button>
          </section>
        )}

        {showModal && (
          <div
            style={{
              position: "fixed",
              top: "0",
              left: "0",
              right: "0",
              bottom: "0",
              background: "rgba(0, 0, 0, 0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "2rem",
                borderRadius: "8px",
                width: "400px",
                boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.1)",
              }}
            >
              <h3>Add New User</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddUser();
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={newUserData.name}
                  onChange={handleInputChange}
                  required
                  style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ddd" }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={newUserData.email}
                  onChange={handleInputChange}
                  required
                  style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ddd" }}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={newUserData.password}
                  onChange={handleInputChange}
                  required
                  style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ddd" }}
                />
                <select
                  name="role"
                  value={newUserData.role}
                  onChange={handleInputChange}
                  style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ddd" }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>

                <button
                  type="submit"
                  style={{
                    marginTop: "1rem",
                    padding: "0.8rem 1.5rem",
                    background: primaryMint,
                    color: "#064e3b",
                    borderRadius: "6px",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Create User
                </button>
              </form>
              <button
                onClick={() => setShowModal(false)} // Close the modal
                style={{
                  marginTop: "1rem",
                  padding: "0.6rem 1.5rem",
                  background: "#ef4444",
                  color: "white",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SidebarLink({ label, onClick }) {
  return (
    <p
      onClick={onClick}
      style={{
        margin: "0.6rem 0",
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      {label}
    </p>
  );
}

function StatCard({ label, value, accent, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        padding: "1.5rem",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.25s ease",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 14px 35px rgba(0,0,0,0.12)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.06)";
      }}
    >
      <p style={{ color: "#6b7280" }}>{label}</p>
      <h2 style={{ color: accent }}>{value}</h2>
    </div>
  );
}

export default UserDashboardPage;
