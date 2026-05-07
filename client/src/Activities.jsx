import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchActivities = async () => {
      const res = await axios.get("http://localhost:5000/activities");
      setActivities(res.data);
    };
    fetchActivities();
  }, []);

 const filtered = activities.filter(a =>
  (a.title || "").toLowerCase().includes(search.toLowerCase())
);

  return (
    <div style={{
      padding: "20px",
      background: "linear-gradient(135deg, #0c695f, #0f172a)",
      minHeight: "100vh",
      color: "white"
    }}>

      {/* Top Bar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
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

        <input
          placeholder="Search activities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white",
            backdropFilter: "blur(10px)"
          }}
        />
      </div>

      <h2 style={{
        marginBottom: "20px",
        textShadow: "0 0 10px #0c695f"
      }}>
        🎯 Explore Activities
      </h2>

      {/* Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px"
      }}>

        {filtered.map((act, index) => (
          <div
           key={act._id}
            onClick={() => setSelected(act)}
            style={{
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              padding: "18px",
              borderRadius: "14px",
              transition: "0.3s",
              cursor: "pointer",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              animation: "fadeUp 0.4s ease"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{
              color: "#ffffff",
              textShadow: "0 0 8px #000000"
            }}>
              {act.title || "No Title"}
            </h3>
          </div>
        ))}

      </div>

      {/* POPUP */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backdropFilter: "blur(8px)",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(135deg, #0c695f, #0f172a)",
              padding: "25px",
              borderRadius: "18px",
              width: "420px",
              maxHeight: "80vh",
              overflowY: "auto",
              color: "white",
              boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
              animation: "popup 0.3s ease"
            }}
          >
            <button
              onClick={() => setSelected(null)}
              style={{
                float: "right",
                background: "#ef4444",
                border: "none",
                color: "white",
                padding: "6px 12px",
                cursor: "pointer",
                borderRadius: "8px"
              }}
            >
              ✕
            </button>

            <h2 style={{ marginTop: "10px" }}>
              {selected.title}
            </h2>

            <p style={{
              marginTop: "10px",
              color: "#cbd5f5"
            }}>
              {selected.description}
            </p>

            <h4 style={{
              marginTop: "15px",
              color: "#38bdf8"
            }}>
              Rules:
            </h4>

            <ul style={{
              paddingLeft: "18px",
              color: "#cbd5f5"
            }}>
              {selected.rules?.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {/* Animations */}
          <style>
            {`
              @keyframes popup {
                from {
                  opacity: 0;
                  transform: scale(0.8);
                }
                to {
                  opacity: 1;
                  transform: scale(1);
                }
              }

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
      )}

    </div>
  );
}

export default Activities;