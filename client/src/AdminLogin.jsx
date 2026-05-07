import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [roll, setRoll] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/admin-login", {
        roll,
        password,
      });

      alert(res.data.message);
      navigate("/admin-Dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    }
  };

  const container = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #020617, #0f172a, #1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white"
  };

  const card = {
    width: "100%",
    maxWidth: "400px",
    padding: "30px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 0 40px rgba(0,0,0,0.7)"
  };

  const title = {
    textAlign: "center",
    marginBottom: "20px",
    color: "#38bdf8"
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "#020617",
    color: "white"
  };

  const button = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
    color: "white",
    cursor: "pointer",
    fontSize: "15px"
  };

  const link = {
    color: "#38bdf8",
    cursor: "pointer"
  };

  return (
    <div style={container}>
      <div style={card}>

        <h2 style={title}>🔐 Admin Login</h2>

        <input
          placeholder="Admin ID"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button style={button} onClick={handleLogin}>
          Login 🚀
        </button>

        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Don’t have an account?{" "}
          <span style={link} onClick={() => navigate("/admin-signup")}>
            Signup
          </span>
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;