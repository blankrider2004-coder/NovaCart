import { useNavigate } from "react-router-dom";
import novaCartImg from "../assets/novacart.png";

function HomePage() {
  const navigate = useNavigate();

  const primaryMint = "#38d996";
  const darkOverlay = "rgba(15, 23, 42, 0.65)";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(${darkOverlay}, ${darkOverlay}), url(${novaCartImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        color: "white",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          textAlign: "center",
          backdropFilter: "blur(2px)",
        }}
      >
        <h1
          style={{
            fontSize: "3.2rem",
            fontWeight: 800,
            marginBottom: "0.8rem",
            letterSpacing: "1px",
          }}
        >
          NovaCart
        </h1>

        <h2
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            marginBottom: "1.2rem",
            lineHeight: 1.3,
          }}
        >
          Smart Shopping. <br /> Seamless Experience.
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: 1.7,
            maxWidth: "650px",
            margin: "0 auto 2.5rem",
            color: "#e5e7eb",
          }}
        >
          NovaCart is a modern online shopping platform that helps you browse
          products, manage your cart, save items to your wishlist, and track
          orders — all in one intuitive dashboard.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.2rem",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "0.9rem 2rem",
              background: primaryMint,
              color: "#064e3b",
              borderRadius: "999px",
              border: "none",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(56,217,150,0.45)",
              transition: "0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = "#2fcf8e")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = primaryMint)
            }
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            style={{
              padding: "0.9rem 2rem",
              background: "transparent",
              color: "white",
              borderRadius: "999px",
              border: "2px solid white",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
