import { useEffect, useState } from "react";
import axios from "axios";

function AdminSuggestions() {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/suggestions")
      .then(res => setSuggestions(res.data));
  }, []);

  const approve = async (id) => {
    await axios.put(`http://localhost:5000/approve/${id}`);
    window.location.reload();
  };

  const reject = async (id) => {
    await axios.put(`http://localhost:5000/reject/${id}`);
    window.location.reload();
  };
const container = {
  minHeight: "100vh",
  background: "#0a0f1c",
  padding: "20px",
  color: "#e5e7eb"
};

const panel = {
  maxWidth: "1100px",
  margin: "auto"
};

const title = {
  marginBottom: "20px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px"
};

const card = {
  background: "#111827",
  padding: "18px",
  borderRadius: "10px",
  border: "1px solid #1f2937",
  boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
  transition: "0.3s"
};

const cardTitle = {
  marginBottom: "10px",
  color: "#60a5fa"
};

const desc = {
  fontSize: "14px",
  color: "#cbd5f5",
  marginBottom: "10px"
};

const rules = {
  fontSize: "13px",
  color: "#9ca3af",
  marginBottom: "10px"
};

const btnRow = {
  display: "flex",
  gap: "10px",
  marginTop: "10px"
};

const btnApprove = {
  flex: 1,
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  background: "#22c55e",
  color: "white",
  cursor: "pointer"
};

const btnReject = {
  flex: 1,
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  background: "#ef4444",
  color: "white",
  cursor: "pointer"
};
  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>Suggestions</h2>

        <div style={grid}>
          {suggestions.map(s => (
            <div key={s._id} style={card}>

              <h3 style={cardTitle}>{s.title}</h3>

              <p style={desc}>{s.description}</p>

              <p style={rules}>
                <strong>Rules:</strong> {s.rules || "None"}
              </p>

              <p style={{
                color:
                  s.status === "Approved"
                    ? "#22c55e"
                    : s.status === "Rejected"
                    ? "#ef4444"
                    : "#facc15"
              }}>
                Status: {s.status}
              </p>

              {s.status === "Pending" && (
                <div style={btnRow}>
                  <button
                    style={btnApprove}
                    onClick={() => approve(s._id)}
                  >
                    Approve
                  </button>

                  <button
                    style={btnReject}
                    onClick={() => reject(s._id)}
                  >
                    Reject
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminSuggestions;