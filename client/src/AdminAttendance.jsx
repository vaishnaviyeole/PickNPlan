import { useEffect, useState } from "react";
import axios from "axios";

function AdminAttendance() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    const res = await axios.get("http://localhost:5000/attendance");
    setData(res.data);
  };

  // ✅ GROUP DATA
  const grouped = {};
  data.forEach(item => {
    const date = new Date(item.timestamp).toLocaleDateString();

    if (!grouped[date]) grouped[date] = {};
    if (!grouped[date][item.activityId]) {
      grouped[date][item.activityId] = [];
    }

    grouped[date][item.activityId].push(item);
  });
const container = {
  minHeight: "100vh",
  background: "#0a0f1c",
  padding: "20px",
  color: "#e5e7eb",
  display: "flex",
  justifyContent: "center"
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

const dateCard = {
  marginBottom: "20px",
  padding: "15px",
  borderRadius: "10px",
  background: "#020617",
  border: "1px solid #1f2937"
};

const dateTitle = {
  marginBottom: "10px",
  color: "#60a5fa"
};

const activityCard = {
  marginBottom: "12px",
  padding: "10px",
  borderRadius: "8px",
  background: "#0f172a",
  border: "1px solid #1f2937"
};

const activityTitle = {
  marginBottom: "8px",
  color: "#22c55e"
};

const list = {
  display: "flex",
  flexDirection: "column",
  gap: "6px"
};

const studentRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "6px 10px",
  borderRadius: "6px",
  background: "#020617",
  fontSize: "14px"
};

const roll = {
  color: "#9ca3af"
};
  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>📋 Attendance Records</h2>

        {Object.keys(grouped).map(date => (
          <div key={date} style={dateCard}>

            <h3 style={dateTitle}>📅 {date}</h3>

            {Object.keys(grouped[date]).map(activity => (
              <div key={activity} style={activityCard}>

                <h4 style={activityTitle}>📌 {activity}</h4>

                <div style={list}>
                  {grouped[date][activity].map((item, index) => (
                    <div key={index} style={studentRow}>
                      <span>👤 {item.name || "N/A"}</span>
                      <span style={roll}>({item.roll})</span>
                    </div>
                  ))}
                </div>

              </div>
            ))}

          </div>
        ))}

      </div>
    </div>
  );
}

export default AdminAttendance;