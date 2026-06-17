import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [recommended, setRecommended] = useState([]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetch(`http://localhost:3001/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setEditName(data.name);
        setEditPrice(data.price);
        setEditDescription(data.description || "");
      });

    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((p) => String(p.id) !== id);
        setRecommended(filtered.slice(0, 4));
      });
  }, [id]);

  /* =====================
     USER ACTIONS
     ===================== */
  const addToCart = async () => {
    if (!user) return navigate("/login");

    await fetch("http://localhost:3001/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userEmail: user.email,
        name: product.name,
        price: product.price,
      }),
    });

    navigate("/cart");
  };

  const addToWishlist = async () => {
    if (!user) return navigate("/login");

    await fetch("http://localhost:3001/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...product,
        userEmail: user.email,
        id: product._id || product.id,
      }),
    });

    window.dispatchEvent(new Event("wishlistUpdated"));
    alert("Added to wishlist");
  };

  /* =====================
     ADMIN ACTIONS
     ===================== */
  const updateProduct = async () => {
    const formData = new FormData();
    formData.append("userEmail", user.email);
    formData.append("name", editName);
    formData.append("price", editPrice);
    formData.append("description", editDescription);
    if (editImage) formData.append("image", editImage);

    await fetch(`http://localhost:3001/admin/products/${id}`, {
      method: "PUT",
      body: formData,
    });

    setShowEditModal(false);
    window.location.reload();
  };

  const deleteProduct = async () => {
    if (!window.confirm("Delete this product permanently?")) return;

    await fetch(`http://localhost:3001/admin/products/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: user.email }),
    });

    navigate("/products");
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div style={page}>
      <div style={card}>
        {/* =====================
            MAIN PRODUCT
           ===================== */}
        <div style={row}>
          <img src={product.image} alt={product.name} style={image} />

          <div style={{ flex: 1 }}>
            <h1>{product.name}</h1>
            <p style={{ color: "#475569" }}>{product.description}</p>
            <h2 style={{ color: "#0d6efd" }}>${product.price}</h2>

            <button style={btnBlue} onClick={addToCart}>
              Add to Cart
            </button>
            <br />
            <button style={btnRed} onClick={addToWishlist}>
              Add to Wishlist
            </button>

            {/* =====================
                ADMIN CONTROLS
               ===================== */}
            {isAdmin && (
              <div style={{ marginTop: "1.5rem" }}>
                <button style={btnGray} onClick={() => setShowEditModal(true)}>
                  Edit Product
                </button>
                <button style={btnDanger} onClick={deleteProduct}>
                  Delete Product
                </button>
              </div>
            )}
          </div>
        </div>

        {/* =====================
            RECOMMENDED
           ===================== */}
        <section>
          <h2>You may also like</h2>
          <div style={grid}>
            {recommended.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                style={recCard}
              >
                <img src={item.image} alt={item.name} style={recImg} />
                <h4>{item.name}</h4>
                <p style={{ fontWeight: 700 }}>${item.price}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* =====================
          EDIT MODAL
         ===================== */}
      {showEditModal && (
        <div style={overlay}>
          <div style={modal}>
            <h3>Edit Product</h3>

            <input value={editName} onChange={(e) => setEditName(e.target.value)} />
            <input
              type="number"
              value={editPrice}
              onChange={(e) => setEditPrice(e.target.value)}
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
            <input type="file" onChange={(e) => setEditImage(e.target.files[0])} />

            <button style={btnBlue} onClick={updateProduct}>
              Save Changes
            </button>
            <button style={btnDanger} onClick={() => setShowEditModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =====================
   STYLES
   ===================== */
const page = {
  padding: "3rem",
  background: "#f8fafc",
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
};

const card = {
  background: "#fff",
  padding: "2.5rem",
  borderRadius: "22px",
  maxWidth: "1100px",
  width: "100%",
};

const row = { display: "flex", gap: "3rem", flexWrap: "wrap" };
const image = { width: "380px", borderRadius: "18px", objectFit: "contain" };

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "1.5rem",
};

const recCard = {
  padding: "1rem",
  borderRadius: "16px",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const recImg = { width: "100%", borderRadius: "12px" };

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

const btnBlue = {
  background: "#0d6efd",
  color: "white",
  padding: "0.8rem 2rem",
  border: "none",
  borderRadius: "999px",
  cursor: "pointer",
};

const btnRed = {
  background: "#f43f5e",
  color: "white",
  padding: "0.8rem 2rem",
  border: "none",
  borderRadius: "999px",
  cursor: "pointer",
};

const btnGray = {
  background: "#64748b",
  color: "white",
  padding: "0.6rem 1.6rem",
  border: "none",
  borderRadius: "10px",
  marginRight: "0.8rem",
};

const btnDanger = {
  background: "#ef4444",
  color: "white",
  padding: "0.6rem 1.6rem",
  border: "none",
  borderRadius: "10px",
};

export default ProductPage;
