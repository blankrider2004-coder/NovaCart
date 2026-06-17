import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Admin form state
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  const searchQuery =
    new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ===============================
  // ADMIN: ADD PRODUCT
  // ===============================
  const addProduct = async () => {
    if (!name || !price || !file) {
      alert("All fields are required");
      return;
    }

    const formData = new FormData();
    formData.append("userEmail", user.email);
    formData.append("name", name);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("image", file);

    await fetch("http://localhost:3001/admin/products", {
      method: "POST",
      body: formData,
    });

    setShowAddModal(false);
    window.location.reload();
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      {/* HEADER */}
      <div
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          padding: "3rem 2rem",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.4rem", color: "#2563eb" }}>
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : "Shop Products"}
        </h1>
        <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
          Discover stylish and modern collections
        </p>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "3rem" }}>
        {/* ADMIN BUTTON */}
        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            style={{
              marginBottom: "2rem",
              padding: "0.8rem 2rem",
              background: "#0d6efd",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            + Add Product
          </button>
        )}

        {filteredProducts.length === 0 ? (
          <p style={{ textAlign: "center", color: "#6b7280" }}>
            No products found.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "2rem",
            }}
          >
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/product/${p.id}`)}
                style={{
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  transition: "transform 0.25s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "translateY(-6px)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "1.2rem" }}>
                  <h3>{p.name}</h3>
                  <p style={{ fontWeight: 700, color: "#2563eb" }}>
                    ${p.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===============================
          ADD PRODUCT MODAL (ADMIN)
         =============================== */}
      {showAddModal && (
        <div style={overlay}>
          <div style={modal}>
            <h3>Add Product</h3>

            <input
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="Price"
              type="number"
              onChange={(e) => setPrice(e.target.value)}
            />
            <textarea
              placeholder="Description"
              onChange={(e) => setDescription(e.target.value)}
            />
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <button onClick={addProduct} style={primaryBtn}>
              Add
            </button>
            <button onClick={() => setShowAddModal(false)} style={dangerBtn}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===============================
   STYLES
   =============================== */
const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modal = {
  background: "#fff",
  padding: "2rem",
  borderRadius: "14px",
  width: "420px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const primaryBtn = {
  background: "#0d6efd",
  color: "white",
  border: "none",
  padding: "0.7rem",
  borderRadius: "10px",
  fontWeight: 700,
  cursor: "pointer",
};

const dangerBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "0.7rem",
  borderRadius: "10px",
  cursor: "pointer",
};

export default ProductsPage;
