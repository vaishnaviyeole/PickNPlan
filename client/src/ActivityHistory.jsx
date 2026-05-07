import { useEffect, useState } from "react";
import axios from "axios";

function ActivityHistory() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await axios.get("http://localhost:5000/activity-records");
      setRecords(res.data || []);
    } catch (err) {
      console.log(err);
      setRecords([]);
    }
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
  maxWidth: "1000px",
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

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "18px"
};

const card = {
  padding: "18px",
  borderRadius: "12px",
  background: "#020617",
  border: "1px solid #1f2937",
  transition: "0.3s",
};

const cardTitle = {
  color: "#22c55e",
  marginBottom: "6px"
};

const desc = {
  fontSize: "14px",
  color: "#cbd5f5",
  marginBottom: "10px"
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "13px",
  marginTop: "5px"
};

const winner = {
  color: "#facc15"
};

const date = {
  marginTop: "10px",
  fontSize: "12px",
  color: "#9ca3af",
  textAlign: "right"
};

const noData = {
  textAlign: "center",
  padding: "20px",
  color: "#9ca3af"
};

  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>📜 Activity History</h2>

        <div style={grid}>
          {records.length === 0 ? (
            <div style={noData}>No records found</div>
          ) : (
            records.map((r, i) => (
              <div key={i} style={card}>

                <h3 style={cardTitle}>{r.title}</h3>

                <p style={desc}>{r.description}</p>

                <div style={infoRow}>
                  <span>👥 Participants:</span>
                  <span>{r.participants || 0}</span>
                </div>

                <div style={infoRow}>
                  <span>🏆 Winners:</span>
                  <span style={winner}>
                    {r.winners?.length ? r.winners.join(", ") : "Not declared"}
                  </span>
                </div>

                <div style={date}>
                  📅 {r.date}
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default ActivityHistory;