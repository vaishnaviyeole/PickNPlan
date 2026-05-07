import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "./firebase";

function Signup() {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
const handleGoogle = async () => {
  try {
    localStorage.clear(); // 🔥 Step 2 (top)

   const result = await signInWithPopup(auth, provider);
const user = result.user;

localStorage.clear();

localStorage.setItem("user", JSON.stringify(user));
localStorage.setItem("email", user.email); // 👈 here
localStorage.setItem("isLoggedIn", "true"); 
await axios.post("http://localhost:5000/google-login", {
  name: user.displayName,
  email: user.email,
});

    navigate("/dashboard");

  } catch (err) {
    console.log(err);
    alert("Google Login Failed ❌");
  }
};
 const handleSignup = async () => {
  try {
    await axios.post("http://localhost:5000/signup", {
      name,
      roll,
      password,
    });

    localStorage.clear(); // ✅ HERE (before navigate)

    alert("Signup successful ✅");
    navigate("/login");

  } catch (err) {
    alert("Error ❌");
  }
};
/* 🎨 STYLES */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #020617, #0f172a)",
};

const glow = {
  position: "absolute",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(124,58,237,0.4), transparent)",
  filter: "blur(90px)",
};

const card = {
  zIndex: 2,
  width: "320px",
  padding: "30px",
  borderRadius: "15px",
  background: "rgba(17,24,39,0.8)",
  backdropFilter: "blur(10px)",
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
};

const btn = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(135deg, #7c3aed, #6366f1)",
  color: "white",
  cursor: "pointer",
};

const link = {
  marginTop: "15px",
  color: "#38bdf8",
  cursor: "pointer",
};

const googleBtn = {
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#020617",
  color: "white",
  cursor: "pointer",
  marginTop: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

  return (
    <div style={container}>
      <div style={glow}></div>

      <div style={card}>
        <h2 style={title}>🚀 Create Account</h2>

        <input style={input} placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input style={input} placeholder="Roll Number" onChange={(e) => setRoll(e.target.value)} />
        <input type="password" style={input} placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button style={btn} onClick={handleSignup}>Sign Up</button>

        <p style={link} onClick={() => navigate("/login")}>
          Already have account? Login
        </p>
    <button style={googleBtn} onClick={handleGoogle}>
  <img
    src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
    alt="google"
    style={{ width: "18px", marginRight: "10px" }}
  />
  Continue with Google
</button>
      </div>
    </div>
  );
}

export default Signup;