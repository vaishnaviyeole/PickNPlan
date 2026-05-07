import { useEffect, useState } from "react";
import axios from "axios";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

const user = JSON.parse(localStorage.getItem("user"));
const roll = user?.roll;
console.log("ROLL:", roll);
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const res = await axios.get(
      `http://localhost:5000/notifications/${roll}`
    );
    setNotifications(res.data);
  };

  // 🕒 time formatter
  const formatTime = (time) => {
    const diff = Date.now() - new Date(time);

    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    if (hours < 24) return `${hours} hr ago`;

    return new Date(time).toLocaleDateString();
  };

return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    padding: "20px",
    color: "white"
  }}>

    {/* Header */}
    <h2 style={{
      textAlign: "center",
      marginBottom: "25px",
      color: "#ffffff",
      textShadow: "0 0 10px #000000"
    }}>
      🔔 Notifications
    </h2>

    {/* List */}
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "15px"
    }}>

      {notifications.length === 0 ? (
        <p style={{ textAlign: "center", color: "#94a3b8" }}>
          No notifications 😴
        </p>
      ) : (
        notifications.map((n, i) => (
          <div
            key={i}
            style={{
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              padding: "15px",
              borderRadius: "14px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              transition: "0.3s",
              animation: "fadeUp 0.4s ease",
              borderLeft: "4px solid #38bdf8"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <p style={{
              margin: "0 0 8px 0",
              fontSize: "15px",
              color: "#e2e8f0"
            }}>
              {n.message}
            </p>

            <small style={{
              color: "#94a3b8",
              fontSize: "12px"
            }}>
              🕒 {formatTime(n.createdAt)}
            </small>
          </div>
        ))
      )}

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

  </div>
);
}

export default Notifications;