import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Leaderboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get("http://localhost:5000/leaderboard");
        setUsers(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div style={styles.page}>

      {/* Back Button */}
      <button onClick={() => navigate("/dashboard")} style={styles.backBtn}>
        ⬅ Back
      </button>

      {/* Title */}
      <h1 style={styles.title}>🏆 Leaderboard</h1>

      {/* List */}
      <div style={styles.container}>

        {users.map((user, index) => (
          <div key={index} style={styles.card(index)}>

            {/* Left */}
            <div style={styles.left}>

              <span style={styles.rank}>
                {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
                {index > 2 && `#${index + 1}`}
              </span>

              <div style={styles.avatar}>
                {user.roll?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 style={{ margin: 0 }}>{user.roll}</h3>
                <p style={{ margin: 0, fontSize: "12px", color: "#cbd5e1" }}>
                  Student ID
                </p>
              </div>

            </div>

            {/* Right */}
            <div style={styles.points}>
              🪙 {user.points}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Leaderboard;

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    fontFamily: "Arial",
    background:
      "radial-gradient(circle at top, #1e3a8a, #0f172a 40%, #020617 100%)"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    textShadow: "0 0 10px rgba(56,189,248,0.4)"
  },

  backBtn: {
    padding: "8px 14px",
    borderRadius: "10px",
    border: "none",
    background: "#22c55e",
    color: "white",
    cursor: "pointer",
    marginBottom: "15px"
  },

  container: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "600px",
    margin: "0 auto"
  },

  /* 🌈 GRADIENT RANK CARDS */
  card: (index) => {
    const base = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px",
      borderRadius: "16px",
      backdropFilter: "blur(14px)",
      transition: "0.3s",
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: "0 12px 30px rgba(0,0,0,0.35)"
    };

    if (index === 0) {
      return {
        ...base,
        background:
          "linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)",
        boxShadow: "0 0 30px rgba(124,58,237,0.5)"
      };
    }

    if (index === 1) {
      return {
        ...base,
        background:
          "linear-gradient(135deg, #06b6d4, #3b82f6, #6366f1)",
        boxShadow: "0 0 25px rgba(59,130,246,0.4)"
      };
    }

    if (index === 2) {
      return {
        ...base,
        background:
          "linear-gradient(135deg, #f97316, #ef4444, #f43f5e)",
        boxShadow: "0 0 25px rgba(244,63,94,0.4)"
      };
    }

    return {
      ...base,
      background:
        "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
      boxShadow: "0 10px 20px rgba(0,0,0,0.25)"
    };
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  rank: {
    fontSize: "18px",
    width: "40px",
    textAlign: "center"
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    color: "white",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 0 10px rgba(255,255,255,0.15)"
  },

  points: {
    fontSize: "18px",
    fontWeight: "bold"
  }
};