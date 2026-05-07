import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Suggest() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState(""); // 👈 ADD
  const navigate = useNavigate();
const handleSubmit = async () => {
  const roll = localStorage.getItem("roll");
  const user = JSON.parse(localStorage.getItem("user"));
  await axios.post("http://localhost:5000/suggest", {
    title,
    description,
    rules: rules.split(","), // 👈 convert to array
    roll: user?.roll
  });

  alert("Suggestion sent ✅");
  navigate("/my-suggestions");
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  background: "#0f172a",
  color: "white"
};

 return (
  <div style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    color: "white",
    padding: "20px"
  }}>

    <div style={{
      width: "100%",
      maxWidth: "420px",
      background: "linear-gradient(135deg, #1e293b, #0f172a)",
      padding: "25px",
      borderRadius: "18px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      animation: "fadeUp 0.4s ease"
    }}>

      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
        <h2 style={{
          margin: 0,
          color: "#ffffff",
          textShadow: "0 0 10px #000000"
        }}>
          💡 Suggest Activity
        </h2>

 
      </div>

      {/* Title */}
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        style={inputStyle}
      />

      {/* Description */}
      <textarea
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
        style={{ ...inputStyle, height: "90px" }}
      />

      {/* Rules */}
      <input
        placeholder="Rules (comma separated)"
        onChange={(e) => setRules(e.target.value)}
        style={inputStyle}
      />

 {/* Submit */}
<button
  onClick={handleSubmit}
  style={{
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(90deg, #22c55e, #4ade80)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
    boxShadow: "0 0 10px #22c55e"
  }}
  onMouseEnter={e => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.boxShadow = "0 0 20px #22c55e";
  }}
  onMouseLeave={e => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "0 0 10px #22c55e";
  }}
>
  Submit 
</button>

{/* Back */}
<button
  onClick={() => navigate("/dashboard")}
  style={{
    width: "100%",
    padding: "10px",
    marginTop: "12px", // ✅ space between buttons
    borderRadius: "10px",
    border: "none",
    background: "#334155",
    color: "white",
    cursor: "pointer",
    transition: "0.3s"
  }}
  onMouseEnter={e => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.background = "#475569";
  }}
  onMouseLeave={e => {
    e.target.style.transform = "scale(1)";
    e.target.style.background = "#334155";
  }}
>
  ⬅ Back
</button>

    </div>

    {/* Animation */}
    <style>
      {`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}
    </style>

  </div>
);
}

export default Suggest;