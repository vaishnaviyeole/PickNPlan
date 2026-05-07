import { useEffect, useState } from "react";
import axios from "axios";

function AdminPollResults() {
  const [poll, setPoll] = useState(null);

useEffect(() => {
  fetchPoll();

  const interval = setInterval(() => {
    fetchPoll();
  }, 3000); // every 3 sec

  return () => clearInterval(interval);
}, []);

  const fetchPoll = async () => {
    const res = await axios.get("http://localhost:5000/poll");
    setPoll(res.data);
  };

  if (!poll) return <p style={{ color: "white" }}>Loading...</p>;

  const total = poll.voters.length;

  const container = {
  minHeight: "100vh",
  background: "#0a0f1c",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
  color: "#e5e7eb"
};

const panel = {
  width: "100%",
  maxWidth: "600px",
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

const question = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#60a5fa"
};

const card = {
  marginBottom: "15px",
  padding: "12px",
  borderRadius: "10px",
  background: "#020617",
  border: "1px solid #1f2937"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "14px",
  marginBottom: "6px"
};

const barBg = {
  width: "100%",
  height: "8px",
  background: "#1e293b",
  borderRadius: "10px",
  overflow: "hidden"
};

const barFill = {
  height: "100%",
  background: "linear-gradient(90deg, #2563eb, #60a5fa)",
  transition: "0.5s"
};

const percentText = {
  textAlign: "right",
  fontSize: "12px",
  marginTop: "4px",
  color: "#9ca3af"
};

const footer = {
  textAlign: "center",
  marginTop: "15px",
  color: "#22c55e"
};

  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>📊 Poll Results</h2>

        <h3 style={question}>{poll.question}</h3>

        {poll.options.map((opt, i) => {
          const percent = total
            ? ((opt.votes / total) * 100).toFixed(1)
            : 0;

          return (
            <div key={i} style={card}>

              {/* Top Row */}
              <div style={row}>
                <span>{opt.text}</span>
                <span>{opt.votes} votes</span>
              </div>

              {/* Progress Bar */}
              <div style={barBg}>
                <div
                  style={{
                    ...barFill,
                    width: `${percent}%`
                  }}
                />
              </div>

              {/* Percentage */}
              <div style={percentText}>
                {percent}%
              </div>

            </div>
          );
        })}

        <h4 style={footer}>
          Total Voters: {total}
        </h4>

      </div>
    </div>
  );
}

export default AdminPollResults;