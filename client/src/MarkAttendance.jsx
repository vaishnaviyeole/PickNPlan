import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MarkAttendance() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const roll = localStorage.getItem("roll");

    try {
      const res = await axios.post("http://localhost:5000/mark-attendance", {
        roll,
        code
      });

      alert(res.data.message);
      setCode("");
    } catch (err) {
      alert("Error ❌");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0c695f, #0f172a)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      color: "white"
    }}>

      {/* Card */}
      <div style={{
        width: "100%",
        maxWidth: "360px",
        background: "rgba(30,41,59,0.7)",
        padding: "25px",
        borderRadius: "16px",
        backdropFilter: "blur(10px)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        textAlign: "center",
        animation: "fadeUp 0.5s ease"
      }}>

        <h2 style={{
          marginBottom: "20px",
          color: "#ffffff",
          textShadow: "0 0 8px #000"
        }}>
          📋 Mark Attendance
        </h2>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            background: "#020617",
            color: "white",
            marginBottom: "15px",
            textAlign: "center",
            letterSpacing: "2px",
            fontWeight: "bold",
            fontSize: "16px"
          }}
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
          Submit ✅
        </button>

        {/* Back */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#334155",
            color: "white",
            cursor: "pointer",
            transition: "0.3s"
          }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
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

export default MarkAttendance;