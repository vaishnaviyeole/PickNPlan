import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";


function AdminDashboard() {
  const [activityId, setActivityId] = useState("");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [teamSize, setTeamSize] = useState(3);
  const [teams, setTeams] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedWinners, setSelectedWinners] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedId = localStorage.getItem("activityId");
    if (savedId) setActivityId(savedId);
  }, []);

  const startAttendance = async () => {
    const storedId = localStorage.getItem("activityId");
    if (!storedId) return alert("Create event first ❌");

    const res = await axios.post("http://localhost:5000/start-attendance", {
      activityId,
    });

    alert("Code: " + res.data.code);
  };
  const [activities, setActivities] = useState([]);

useEffect(() => {
  axios.get("http://localhost:5000/activities")
    .then(res => setActivities(res.data))
    .catch(err => console.log(err));
}, []);

  const fetchStudents = async () => {
    const res = await axios.get(
      `http://localhost:5000/present-students/${activityId}`
    );
    setStudents(res.data);
  };

  const generateTeams = async () => {
    const storedId = localStorage.getItem("activityId");
    if (!storedId) return alert("Start attendance first ❌");

    const res = await axios.get(
      `http://localhost:5000/create-teams/${storedId}/${teamSize}`
    );
    setTeams(res.data);
  };

  const saveRecord = async () => {
    await axios.post("http://localhost:5000/save-record", {
      activityId,
      winners: selectedWinners
    });

    alert("Record saved ✅");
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
  marginBottom: "20px"
};

const section = {
  marginBottom: "25px"
};

const sectionTitle = {
  marginBottom: "10px",
  color: "#9ca3af"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #1f2937",
  background: "#020617",
  color: "#e5e7eb"
};

const btn = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #374151",
  background: "#1f2937",
  color: "#e5e7eb",
  cursor: "pointer"
};

const btnAccent = {
  ...btn,
  background: "#2563eb",
  border: "none",
  color: "white"
};

const studentList = {
  marginTop: "10px"
};

const studentRow = {
  display: "block",
  padding: "8px",
  marginBottom: "5px",
  background: "#020617",
  borderRadius: "6px",
  cursor: "pointer"
};

const teamGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "12px",
  marginTop: "15px"
};

const teamCard = {
  background: "#020617",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #1f2937"
};
const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  marginBottom: "10px"
};
const navGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: "10px"
};

  return (
    <div style={container}>
      <div style={panel}>

        <h1 style={title}>Admin Panel</h1>

        {/* Activity Section */}
        <div style={section}>
          <h3 style={sectionTitle}>Activity</h3>
<select
  onChange={(e) => {
    const act = activities.find(a => a.id === e.target.value);
    console.log("SELECTED:", act); // 🔥 DEBUG
    setSelectedActivity(act);
  }}
  style={inputStyle}
>
  <option value="">Select Activity</option>

  {activities.map((a) => (
    <option key={a.id} value={a.id}>
      {a.title}
    </option>
  ))}
</select>
          <button style={btnAccent} onClick={startAttendance}>
            Start Attendance
          </button>

          <button style={btn} onClick={fetchStudents}>
            Load Students
          </button>
        </div>

        {/* Students */}
        {students.length > 0 && (
          <div style={section}>
            <h3 style={sectionTitle}>Select Winners</h3>

            <div style={studentList}>
              {students.map((s, i) => (
                <label key={i} style={studentRow}>
                  <input
                    type="checkbox"
                    style={{ marginRight: "10px" }}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedWinners([...selectedWinners, s.name]);
                      } else {
                        setSelectedWinners(
                          selectedWinners.filter(w => w !== s.name)
                        );
                      }
                    }}
                  />
                  {s.name}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Teams */}
        <div style={section}>
          <h3 style={sectionTitle}>Teams</h3>

          <input
            type="number"
            placeholder="Team size"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            style={input}
          />

          <button style={btn} onClick={generateTeams}>
            Generate Teams
          </button>

          <div style={teamGrid}>
            {teams.map((team, i) => (
              <div key={i} style={teamCard}>
                <h4 style={{ color: "#60a5fa" }}>Team {i + 1}</h4>
                {team.map((m, j) => (
                  <p key={j}>{m.name}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div style={section}>
          <h3 style={sectionTitle}>Management</h3>

          <div style={navGrid}>
            <button style={btn} onClick={() => navigate("/admin/suggestions")}>Suggestions</button>
            <button style={btn} onClick={() => navigate("/admin/activities")}>Activities</button>
            <button style={btn} onClick={() => navigate("/admin/poll")}>Poll</button>
            <button style={btn} onClick={() => navigate("/admin/poll-results")}>Poll Results</button>
            <button style={btn} onClick={() => navigate("/admin-spin")}>Spin Wheel</button>
            <button style={btn} onClick={() => navigate("/admin-attendance")}>Attendance</button>
            <button style={btn} onClick={() => navigate("/calendar")}>Calendar</button>
            <button style={btn} onClick={() => navigate("/history")}>History</button>
            <button style={btn} onClick={() => navigate("/view-feedback")}>Feedback</button>
          </div>
        </div>

        {/* Save */}
        <button style={btnAccent} onClick={saveRecord}>
          Save Activity Record
        </button>

      </div>
    </div>
  );
}

export default AdminDashboard;