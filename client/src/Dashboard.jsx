import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();

  const [points, setPoints] = useState(0);
  const [voted, setVoted] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [code, setCode] = useState("");
  const [myTeam, setMyTeam] = useState([]);
  const [username, setUsername] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
const roll = user?.roll;

  // ✅ MAIN LOAD
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      navigate("/login");
    }

    fetchAllData();
  }, [navigate]);

  // ✅ ALL DATA FETCH
  const fetchAllData = async () => {
    try {
       setUsername(user?.name);
      const voteRes = await axios.get(
        `http://localhost:5000/hasVoted/${roll}`
      );
      setVoted(voteRes.data.voted);

if (roll) {
  // normal user
  const userRes = await axios.get(`http://localhost:5000/user/${roll}`);
  setPoints(userRes.data.points);
  setUsername(user?.displayName || user?.name || userRes.data.name);

} else if (email) {
  // google user
  const userRes = await axios.get(`http://localhost:5000/user-by-email/${email}`);
  setPoints(userRes.data.points);
 setUsername(user?.displayName || user?.name || userRes.data.name);
}

      const notifRes = await axios.get(
        `http://localhost:5000/notifications/${roll}`
      );
      setNotifications(notifRes.data);

      // ✅ POPUP (ONLY ONCE)
      if (notifRes.data.length > 0) {
        const latest = notifRes.data[0];
        const lastSeen = localStorage.getItem("lastNotification");

        if (lastSeen !== latest._id) {
          alert("🔔 " + latest.message);
          localStorage.setItem("lastNotification", latest._id);
        }
      }

    } catch (err) {
      console.log(err);
    }
  };

  const getLevel = (points) => {
    if (points >= 50) return "Legend 🏆";
    if (points >= 20) return "Pro ⚡";
    return "Rookie 🌱";
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("roll");
    navigate("/login");
  };

  const findMyTeam = async () => {
  try {
    const res = await axios.get(
      `http://localhost:5000/my-team/${roll}`
    );

    if (res.data.length === 0) {
      alert("No team assigned yet ❌");
    } else {
      setMyTeam(res.data);
    }

  } catch (err) {
    console.log(err);
    alert("Error ❌");
  }
};

const cardStyle = {
  flex: "0 0 140px", // 🔥 fixed smaller width
  background: "linear-gradient(135deg, #1e293b, #0f172a)",
  padding: "12px",   // reduced padding
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.5)"
};

const buttonCard = {
  padding: "20px",
  borderRadius: "12px",
  background: "linear-gradient(135deg, #1e293b, #0f172a)",
  textAlign: "center",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 10px 20px rgba(0,0,0,0.4)",
  animation: "fadeUp 0.4s ease"
};

  return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    padding: "20px",
    color: "white"
  }}>

    {/* Profile Header */}
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "20px"
    }}>
      
      <div style={{
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "18px",
        color: "white",
        boxShadow: "0 0 10px #38bdf8"
      }}>
        {roll?.charAt(0).toUpperCase()}
      </div>

      <div>
        <p style={{ margin: 0, fontSize: "14px", color: "#94a3b8" }}>
          Welcome 👋
        </p>
       <h3 style={{ margin: 0 }}>{username}
        </h3>

      </div>
    </div>

{/* Header */}
<div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px"
}}>

  <h1 style={{ textShadow: "0 0 10px #0c695f" }}>
    🎉 Dashboard
  </h1>

  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

    {/* 🔔 Notification Bell */}
    <div
      onClick={() => navigate("/notifications")}
      style={{
        position: "relative",
        cursor: "pointer",
        background: "rgba(255,255,255,0.1)",
        padding: "10px",
        borderRadius: "50%",
        backdropFilter: "blur(10px)",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)"
      }}
    >
      🔔

      {/* Badge */}
      {notifications.length > 0 && (
        <span style={{
          position: "absolute",
          top: "-5px",
          right: "-5px",
          background: "#ef4444",
          color: "white",
          borderRadius: "50%",
          fontSize: "10px",
          padding: "3px 6px"
        }}>
          {notifications.length}
        </span>
      )}
    </div>

    {/* Logout */}
    <button
      onClick={handleLogout}
      style={{
        padding: "8px 15px",
        borderRadius: "10px",
        border: "none",
        background: "#ef4444",
        color: "white",
        cursor: "pointer"
      }}
    >
      Logout
    </button>

  </div>
</div>

    {/* rest of your code stays SAME */}

    {/* Top Stats */}
 <div style={{
  display: "flex",
  gap: "12px",
  marginBottom: "20px",
  justifyContent: " ", // keeps it centered
  flexWrap: "wrap"
}}>
 <div style={cardStyle}>
  <p style={{ fontSize: "14px", color: "#94a3b8", margin: 0 }}>
    🪙 Points
  </p>
  <h1 style={{
    fontSize: "32px",
    margin: "5px 0",
    color: "#22c55e",
    textShadow: "0 0 10px #000000"
  }}>
    {points}
  </h1>
</div>

<div style={cardStyle}>
  <p style={{ fontSize: "14px", color: "#94a3b8", margin: 0 }}>
    🏆 Level
  </p>
  <h1 style={{
    fontSize: "26px",
    margin: "5px 0",
    color: "#38bdf8",
    textShadow: "0 0 10px #000000"
  }}>
    {getLevel(points)}
  </h1>
</div>

    </div>

    {/* Buttons Grid */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
      gap: "15px"
    }}>

      {[
        { text: "Activities 📚", path: "/activities" },
        { text: "Leaderboard 🏆", path: "/leaderboard" },
        { text: "Poll 🗳️", path: "/poll" },
        { text: "Suggest 💡", path: "/suggest" },
        { text: "My Suggestions 📂", path: "/my-suggestions" },
        { text: "Spin 🎡", path: "/spin" },
        { text: "Attendance 📋", path: "/mark" },
        { text: "Calendar 📅", path: "/student-calendar" },
        { text: "Feedback 📝", path: "/feedback" },
        { text: "My Feedback 📊", path: "/student-feedback" }
      ].map((item, i) => (
        <div
          key={i}
          onClick={() => navigate(item.path)}
          style={buttonCard}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          {item.text}
        </div>
      ))}

    </div>

    {/* Team Section */}
    <div style={{ marginTop: "30px" }}>
      <button
        onClick={findMyTeam}
        style={{
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          background: "#38bdf8",
          color: "white",
          cursor: "pointer"
        }}
      >
        Find My Squad 👥
      </button>

      {myTeam.length > 0 && (
        <div style={{
          marginTop: "15px",
          background: "rgba(255,255,255,0.05)",
          padding: "15px",
          borderRadius: "12px"
        }}>
          <h3>My Team 👥</h3>
          {myTeam.map((member, i) => (
            <p key={i}>• {member.name}</p>
          ))}
        </div>
      )}
    </div>

    {/* Styles */}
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

export default Dashboard;