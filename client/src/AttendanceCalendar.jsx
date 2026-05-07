import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import axios from "axios";
import "react-calendar/dist/Calendar.css";
import { useNavigate } from "react-router-dom";

function AttendanceCalendar() {
  const [events, setEvents] = useState([]);
  const [dayEvents, setDayEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/events");
    setEvents(res.data);
  };

  const handleClick = (value) => {
    const formatted = new Date(value).toLocaleDateString("en-CA");
    setSelectedDate(formatted);

    const filtered = events.filter(e => e.date === formatted);
    setDayEvents(filtered);
  };
const container = {
  minHeight: "100vh",
  background: "#0a0f1c",
  display: "flex",
  justifyContent: "center",
  padding: "20px",
  color: "#e5e7eb"
};

const panel = {
  width: "100%",
  maxWidth: "900px",
  background: "#111827",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid #1f2937",
  boxShadow: "0 10px 40px rgba(0,0,0,0.7)"
};

const title = {
  textAlign: "center",
  marginBottom: "15px"
};

const addBtn = {
  marginBottom: "15px",
  padding: "10px 15px",
  borderRadius: "6px",
  border: "none",
  background: "#7c3aed",
  color: "white",
  cursor: "pointer"
};

const calendarCard = {
  padding: "15px",
  borderRadius: "10px",
  background: "#020617",
  border: "1px solid #1f2937",
  marginBottom: "15px"
};

const selectedBox = {
  marginBottom: "15px",
  padding: "10px",
  borderRadius: "8px",
  background: "#020617",
  border: "1px solid #1f2937",
  textAlign: "center",
  color: "#60a5fa"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "15px"
};

const card = {
  padding: "15px",
  borderRadius: "10px",
  background: "#020617",
  border: "1px solid #1f2937"
};

const eventTitle = {
  color: "#22c55e",
  marginBottom: "5px"
};

const desc = {
  fontSize: "14px",
  color: "#cbd5f5"
};

const time = {
  fontSize: "13px",
  marginTop: "5px"
};

const participants = {
  fontSize: "12px",
  marginTop: "8px",
  color: "#9ca3af"
};

const noData = {
  textAlign: "center",
  padding: "20px",
  color: "#9ca3af"
};
  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>📅 Calendar</h2>

        {/* Add Event */}
        <button style={addBtn} onClick={() => navigate("/add-event")}>
          ➕ Add Event
        </button>

        {/* Calendar */}
        <div style={calendarCard}>
          <Calendar
            onClickDay={handleClick}
            tileClassName={({ date }) => {
              const formatted = new Date(date).toLocaleDateString("en-CA");
              return formatted === selectedDate ? "selected-date" : null;
            }}
            tileContent={({ date }) => {
              const formatted = new Date(date).toLocaleDateString("en-CA");
              const event = events.find(e => e.date === formatted);
              if (!event) return null;

              const today = new Date().toLocaleDateString("en-CA");

              return (
                <div style={{
                  height: "6px",
                  width: "6px",
                  backgroundColor: formatted < today ? "#ef4444" : "#22c55e",
                  borderRadius: "50%",
                  margin: "auto",
                  marginTop: "2px"
                }} />
              );
            }}
          />
        </div>

        {/* Selected Date Panel */}
        {selectedDate && (
          <div style={selectedBox}>
            📅 Selected Date: {selectedDate}
          </div>
        )}

        {/* Events */}
        <div style={grid}>
          {dayEvents.length === 0 ? (
            <div style={noData}>No events for this date</div>
          ) : (
            dayEvents.map(e => (
              <div key={e._id} style={card}>
                <h3 style={eventTitle}>{e.title}</h3>
                <p style={desc}>{e.summary}</p>
                <p style={time}>⏰ {e.time}</p>
                <p style={participants}>
                  👥 {e.participants?.length || 0} participants
                </p>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Calendar Styling */}
      <style>{`
        .react-calendar {
          background: #f6f6f6;
          border: none;
          color: white;
          width: 100%;
        }

        .react-calendar__tile {
          border-radius: 8px;
          transition: 0.2s;
        }

        .react-calendar__tile:hover {
          background: #1f2937;
        }

        .react-calendar__tile--active {
          background: #2563eb;
          color: white;
        }

        .react-calendar__navigation button {
          color: #60a5fa;
        }

        .react-calendar__month-view__weekdays {
          color: #9ca3af;
        }

        .selected-date {
          background: #7c3aed !important;
          color: white !important;
          border-radius: 8px;
          box-shadow: 0 0 10px #7c3aed;
        }
      `}</style>

    </div>
  );
}

export default AttendanceCalendar;