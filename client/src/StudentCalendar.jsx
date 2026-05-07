import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import axios from "axios";
import "react-calendar/dist/Calendar.css";
import { useNavigate } from "react-router-dom";

function StudentCalendar() {
  const [events, setEvents] = useState([]);
  const [dayEvents, setDayEvents] = useState([]);
  const navigate = useNavigate();
  const roll = localStorage.getItem("roll");

  // ✅ REGISTER FUNCTION
  const register = async (eventId) => {
    try {
      const res = await axios.post("http://localhost:5000/register-event", {
        roll,
        eventId
      });

      alert(res.data.message);
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/events");
      setEvents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ CLICK DATE
  const handleClick = (value) => {
   const selectedDate = new Date(value)
  .toLocaleDateString("en-CA"); // YYYY-MM-DD

    const filtered = events.filter(e => e.date === selectedDate);

    if (filtered.length === 0) {
      alert("No activities ❌");
      setDayEvents([]);
      return;
    }

    setDayEvents(filtered);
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
      marginBottom: "20px",
      color: "#ffffff",
      textShadow: "0 0 10px #000000"
    }}>
      📅 Activity Calendar
    </h2>

    {/* Calendar Card */}
    <div style={{
      display: "flex",
      justifyContent: "center",
      marginBottom: "20px"
    }}>
      <div style={{
        background: "rgba(30,41,59,0.6)",
        padding: "20px",
        borderRadius: "16px",
        backdropFilter: "blur(10px)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.6)"
      }}>
        <Calendar
          onClickDay={handleClick}
          tileContent={({ date }) => {
            const formatted = new Date(date).toLocaleDateString("en-CA");
            const event = events.find(e => e.date === formatted);
            if (!event) return null;

            const today = new Date().toLocaleDateString("en-CA");

            return (
              <div style={{
                height: "8px",
                width: "8px",
                backgroundColor: formatted < today ? "#ef4444" : "#22c55e",
                borderRadius: "50%",
                margin: "auto",
                marginTop: "2px",
                animation: "pulse 1.5s infinite"
              }} />
            );
          }}
        />
      </div>
    </div>

    {/* Events Section */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "20px"
    }}>

      {dayEvents.map((e, index) => {
       const registered = e.participants?.includes(roll);

const today = new Date().toLocaleDateString("en-CA");
const isPast = e.date < today;

        return (
          <div
            key={e._id}
            style={{
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              padding: "15px",
              borderRadius: "14px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              transition: "0.3s",
              animation: "fadeUp 0.4s ease"
            }}
            onMouseEnter={el => el.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={el => el.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{ color: "#22c55e" }}>{e.title}</h3>

            <p style={{ color: "#cbd5f5", fontSize: "14px" }}>
              {e.summary}
            </p>

            <p style={{ marginTop: "5px", fontSize: "13px" }}>
              ⏰ {e.time}
            </p>
{isPast ? (
  <>
    <p style={{ color: "#ef4444", marginTop: "10px" }}>
      ⛔ Event Completed
    </p>

    <button
      onClick={() => {
        localStorage.setItem("activityId", e._id); // 🔥 VERY IMPORTANT
        navigate("/feedback");
      }}
      style={{
        marginTop: "10px",
        padding: "8px 15px",
        borderRadius: "20px",
        border: "none",
        background: "linear-gradient(90deg, #38bdf8, #0ea5e9)",
        color: "white",
        cursor: "pointer",
        boxShadow: "0 0 10px #38bdf8"
      }}
    >
      Give Feedback ⭐
    </button>
  </>
) : registered ? (
  <p style={{ color: "#22c55e", marginTop: "10px" }}>
    ✅ Already Registered
  </p>
) : (
  <button
    onClick={() => register(e._id)}
    style={{
      marginTop: "10px",
      padding: "8px 15px",
      borderRadius: "20px",
      border: "none",
      background: "linear-gradient(90deg, #22c55e, #4ade80)",
      color: "white",
      cursor: "pointer",
      transition: "0.3s",
      boxShadow: "0 0 10px #22c55e"
    }}
    onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
    onMouseLeave={e => e.target.style.transform = "scale(1)"}
  >
    Register 🚀
  </button>
)}
          </div>
        );
      })}

    </div>

    {/* Back Button */}
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          background: "#334155",
          color: "white",
          cursor: "pointer"
        }}
      >
        ⬅ Back
      </button>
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

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
          100% { transform: scale(1); opacity: 1; }
        }
          .react-calendar {
   background: #dfe2e4;
  border: none;
  color: white;
  width: 100%;
}

.react-calendar__tile {
  padding: 12px 6px;
  border-radius: 10px;
  transition: 0.3s;
}

.react-calendar__tile:hover {
  background: #38bdf8;
  color: black;
  transform: scale(1.1);
}

.react-calendar__tile--active {
  background: linear-gradient(90deg, #22c55e, #4ade80);
  color: black;
  box-shadow: 0 0 10px #22c55e;
}

.react-calendar__navigation button {
  color: #38bdf8;
  font-weight: bold;
}

.react-calendar__month-view__weekdays {
  color: #94a3b8;
}
      `}
    </style>

  </div>
);
}

export default StudentCalendar;