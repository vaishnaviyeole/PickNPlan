import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentFeedback() {
  const [data, setData] = useState([]);
const navigate = useNavigate();
const user = JSON.parse(localStorage.getItem("user"));
const roll = user?.roll;;
  useEffect(() => {
    fetchFeedback();
  }, []);



const fetchFeedback = async () => {
  if (!roll) return;

  const res = await axios.get(
    `http://localhost:5000/my-feedback/${roll}`
  );

  setData(res.data);
};

  return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    padding: "20px",
    color: "white"
  }}>

    <h2 style={{
      textAlign: "center",
      marginBottom: "25px",
      color: "#ffffff",
      textShadow: "0 0 10px #000000"
    }}>
      📊 My Feedback
    </h2>

    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gap: "20px"
    }}>

      {data.map((f, i) => (
        <div
          key={i}
          style={{
            background: "linear-gradient(135deg, #1e293b, #0f172a)",
            padding: "18px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
            transition: "0.3s",
            animation: "fadeUp 0.4s ease"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <h3 style={{ color: "#22c55e" }}>
            📌 {f.activityId?.title}
          </h3>

          <p style={{ fontSize: "13px", color: "#94a3b8" }}>
            📅 {f.activityId?.date}
          </p>

          {/* ⭐ Rating */}
          <div style={{ margin: "10px 0", fontSize: "22px" }}>
            {"⭐".repeat(f.rating)}
          </div>

          {/* 💬 Comment */}
          <div style={{
            background: "rgba(255,255,255,0.05)",
            padding: "10px",
            borderRadius: "10px",
            fontSize: "14px",
            color: "#cbd5f5"
          }}>
            💬 {f.comment}
          </div>
        </div>
      ))}

    </div>

    {/* Animations */}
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
    <div style={{ textAlign: "center", marginTop: "25px" }}>
  <button
    onClick={() => navigate("/dashboard")}
    style={{
      padding: "10px 20px",
      borderRadius: "10px",
      border: "none",
      background: "#334155",
      color: "white",
      cursor: "pointer",
      transition: "0.3s"
    }}
    onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
    onMouseLeave={e => e.target.style.transform = "scale(1)"}
  >
    ⬅ Back
  </button>
</div>

  </div>
);
}

export default StudentFeedback;