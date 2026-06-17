import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const primaryMint = "#38d996";
  const darkMint = "#17b978";

  const handleSignup = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setMsg("Signup successful! Redirecting...");
        setTimeout(() => navigate("/login"), 800);
      } else {
        setMsg("Signup failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setMsg("Error connecting to the backend. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f7f6",
        padding: "1rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          padding: "2.3rem",
          borderRadius: "20px",
          boxShadow: "0 20px 45px rgba(15, 52, 67, 0.10)",
          border: "1px solid rgba(0,0,0,0.03)",
        }}
      >
        <h2
          style={{
            marginBottom: "1.4rem",
            textAlign: "center",
            fontSize: "1.8rem",
            fontWeight: "700",
            color: "#1d2b3a",
            letterSpacing: "0.5px",
          }}
        >
          Create Your Account
        </h2>

        <form
          onSubmit={handleSignup}
          style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}
        >
          <Field
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Field
            label="Email"
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <Field
            label="Password"
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            style={{
              marginTop: "0.5rem",
              padding: "0.85rem",
              background: primaryMint,
              color: "white",
              fontWeight: 600,
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "0.2s",
              boxShadow: "0px 8px 18px rgba(56,217,150,0.32)",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = darkMint)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = primaryMint)
            }
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {msg && (
          <p
            style={{
              marginTop: "1rem",
              textAlign: "center",
              fontSize: "0.9rem",
              color: "#0f5132",
              background: "#d1fae5",
              padding: "0.6rem",
              borderRadius: "10px",
            }}
          >
            {msg}
          </p>
        )}

        <p
          style={{
            marginTop: "1.2rem",
            textAlign: "center",
            fontSize: "0.9rem",
            color: "#555",
          }}
        >
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{
              color: primaryMint,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <label
        style={{ marginBottom: "0.3rem", color: "#333", fontWeight: 500 }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required
        style={{
          padding: "0.8rem",
          borderRadius: "10px",
          border: "1.5px solid #cfd8dc",
          fontSize: "0.95rem",
          background: "#fafafa",
          transition: "0.2s",
        }}
        onFocus={(e) =>
          (e.currentTarget.style.borderColor = "#38d996")
        }
        onBlur={(e) =>
          (e.currentTarget.style.borderColor = "#cfd8dc")
        }
      />
    </div>
  );
}

export default SignupPage;
