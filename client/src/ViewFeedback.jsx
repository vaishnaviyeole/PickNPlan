import { useEffect, useState } from "react";
import axios from "axios";

function ViewFeedback() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const res = await axios.get("http://localhost:5000/all-feedback");
      setData(res.data || []);
    } catch (err) {
      console.log(err);
      setData([]);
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
  maxWidth: "1100px",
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
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "18px"
};

const card = {
  padding: "18px",
  borderRadius: "12px",
  background: "#020617",
  border: "1px solid #1f2937",
  transition: "0.3s"
};

const activity = {
  color: "#38bdf8",
  marginBottom: "5px"
};

const date = {
  fontSize: "12px",
  color: "#9ca3af",
  marginBottom: "10px"
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "13px",
  marginTop: "5px"
};

const rating = {
  color: "#facc15"
};

const commentBox = {
  marginTop: "10px",
  padding: "10px",
  borderRadius: "8px",
  background: "#111827",
  border: "1px solid #1f2937",
  fontSize: "13px",
  color: "#cbd5f5"
};

const noData = {
  textAlign: "center",
  padding: "20px",
  color: "#9ca3af"
};

  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>📊 Feedback Dashboard</h2>

        <div style={grid}>
          {data.length === 0 ? (
            <div style={noData}>No feedback available</div>
          ) : (
            data.map((f, i) => (
              <div key={i} style={card}>

                {/* Activity */}
                <h3 style={activity}>
                  {f.activityId?.title || "Activity"}
                </h3>

                <p style={date}>
                  📅 {f.activityId?.date || "No date"}
                </p>

                {/* Info */}
                <div style={infoRow}>
                  <span>👤 Roll:</span>
                  <span>{f.roll}</span>
                </div>

                <div style={infoRow}>
                  <span>⭐ Rating:</span>
                  <span style={rating}>{f.rating}</span>
                </div>

                {/* Comment */}
                <div style={commentBox}>
                  {f.comment || "No comment"}
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default ViewFeedback;