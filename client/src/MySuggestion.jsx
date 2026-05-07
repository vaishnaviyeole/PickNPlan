import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MySuggestion() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const roll = user?.roll;

 useEffect(() => {
  const fetchData = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const roll = user?.roll;

    if (!roll) return; // safety

    const res = await axios.get(
      `http://localhost:5000/my-suggestions/${roll}`
    );

    setData(res.data);
  };

  fetchData();
}, []);

 return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    padding: "20px",
    color: "white"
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
        📂 My Suggestions
      </h2>


    </div>

    {/* Cards */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "20px"
    }}>

      {data.map((s, index) => {
        const statusColor =
          s.status === "Approved" ? "#22c55e" :
          s.status === "Rejected" ? "#ef4444" :
          "#facc15";

        return (
          <div
            key={index}
            style={{
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              padding: "18px",
              borderRadius: "16px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
              transition: "0.3s",
              animation: "fadeUp 0.4s ease"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{ color: "#38bdf8" }}>{s.title}</h3>

            <p style={{
              fontSize: "14px",
              color: "#cbd5f5",
              marginTop: "8px"
            }}>
              {s.description}
            </p>

            {/* Status Badge */}
            <div style={{
              marginTop: "12px",
              display: "inline-block",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              background: statusColor,
              color: "#000",
              fontWeight: "bold"
            }}>
              {s.status}
            </div>
            
          </div>
        );
      })}
      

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
{/* Back */}
{/* Back */}
<button
  onClick={() => navigate("/dashboard")}
  style={{
     padding: "10px 20px",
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
);
}

export default MySuggestion;