import { useState, useEffect } from "react";
import axios from "axios";

function AddEvent() {
  const [activities, setActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/activities")
      .then(res => setActivities(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAddEvent = async () => {
    if (!selectedActivity || !date || !time) {
      alert("Fill all fields ❌");
      return;
    }

   try {
      const res = await axios.post("http://localhost:5000/add-event", {
        title: selectedActivity.title,
        summary: selectedActivity.description,
        date,
        time,
        activityId: selectedActivity._id // ✅ correct ID
      });
localStorage.setItem("activityId", res.data.eventId);
      alert("Event created ✅");
      setSelectedActivity(null);
      setDate("");
      setTime("");
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };
  const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "12px",
  marginBottom: "12px",
  border: "none",
  outline: "none",
  background: "linear-gradient(135deg, #1e293b, #0f172a)",
  color: "white",
  fontSize: "14px",
  boxShadow: "0 0 10px rgba(56,189,248,0.3)",
  cursor: "pointer"
};

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #020617, #0f172a, #1e293b)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      overflow: "hidden"
    }}>

      {/* 🌌 Glow Background */}
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, #22c55e55, transparent)",
        filter: "blur(80px)",
        top: "-100px",
        left: "-100px",
        animation: "float 6s infinite alternate"
      }} />

      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, #00000055, transparent)",
        filter: "blur(80px)",
        bottom: "-100px",
        right: "-100px",
        animation: "float 8s infinite alternate"
      }} />

      {/* 📦 Card */}
      <div style={{
        width: "100%",
        maxWidth: "420px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 0 40px rgba(0,0,0,0.8)",
        animation: "fadeUp 0.5s ease"
      }}>

        <h2 style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#38bdf8",
          textShadow: "0 0 15px #38bdf8"
        }}>
          📅 Create Event
        </h2>

        {/* 🔽 Dropdown */}
<select
  value={selectedActivity?._id || ""}
  onChange={(e) => {
    const act = activities.find(
      a => a._id.toString() === e.target.value
    );
    setSelectedActivity(act);
  }}
>
  <option value="">Select Activity</option>

  {activities.map(a => (
    <option key={a._id} value={a._id}>
      {a.title}
    </option>
  ))}
</select>

        {/* 📄 Description */}
       <textarea
          value={selectedActivity?.description || ""}
          readOnly
          placeholder="Activity Description"
          style={{ ...inputStyle, height: "80px" }}
        />


        {/* 📅 Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={inputStyle}
        />

        {/* ⏰ Time */}
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={inputStyle}
        />

        {/* 🚀 Button */}
        <button
          onClick={handleAddEvent}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(90deg, #22c55e, #4ade80)",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s"
          }}
          onMouseEnter={e => {
            e.target.style.transform = "scale(1.08)";
          }}
          onMouseLeave={e => {
            e.target.style.transform = "scale(1)";
          }}
        >
          Create Event 🚀
        </button>

      </div>

      {/* 🎬 Animations */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            from { transform: translateY(0px); }
            to { transform: translateY(40px); }
          }
        `}
      </style>

    </div>
  );
}

// ✨ Reusable Input Style
const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "12px",
  marginBottom: "12px",
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.08)",
  color: "white",
  backdropFilter: "blur(5px)"
};

export default AddEvent;