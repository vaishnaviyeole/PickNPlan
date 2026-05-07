import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [roll, setRoll] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:5000/login", {
      roll,
      password,
    });

    // ✅ store full user data
    localStorage.setItem("user", JSON.stringify(res.data));
    localStorage.setItem("isLoggedIn", "true");

    alert(res.data.message);
    navigate("/Dashboard");

  } catch (err) {
    alert(err.response?.data?.message || "Login failed ❌");
  }
};

  /* 🎨 STYLES */

  const container = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #020617, #0f172a)",
    position: "relative",
    overflow: "hidden",
  };

  const glow1 = {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "radial-gradient(circle, rgba(124,58,237,0.3), transparent)",
    top: "10%",
    left: "20%",
    filter: "blur(80px)",
    animation: "float 6s infinite",
  };

  const glow2 = {
    position: "absolute",
    width: "250px",
    height: "250px",
    background: "radial-gradient(circle, rgba(56,189,248,0.3), transparent)",
    bottom: "10%",
    right: "20%",
    filter: "blur(80px)",
    animation: "float 8s infinite",
  };

  const card = {
    zIndex: 2,
    width: "320px",
    padding: "30px",
    borderRadius: "16px",
    background: "rgba(17,24,39,0.8)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
    textAlign: "center",
  };

  const title = {
    color: "white",
    marginBottom: "20px",
  };

  const input = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #334155",
    background: "#020617",
    color: "white",
    outline: "none",
  };

  const btn = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #7c3aed, #6366f1)",
    color: "white",
    cursor: "pointer",
    marginTop: "10px",
  };

  const link = {
    marginTop: "15px",
    color: "#38bdf8",
    cursor: "pointer",
    fontSize: "14px",
  };

  return (
    <div style={container}>

      {/* Glow Background */}
      <div style={glow1}></div>
      <div style={glow2}></div>

      <div style={card}>
        <h2 style={title}>🔐 Login</h2>

        <form onSubmit={handleLogin}>
          <input
            style={input}
            placeholder="Roll Number"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
          />

          <input
            type="password"
            style={input}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={btn} type="submit">
            Login
          </button>
        </form>

        <p style={link} onClick={() => navigate("/student-signup")}>
          Don't have an account? Sign up
        </p>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>

    </div>
  );
}

export default Login;