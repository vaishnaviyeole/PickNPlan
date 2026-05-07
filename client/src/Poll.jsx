import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Poll() {
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const roll = localStorage.getItem("roll");
const navigate = useNavigate();
  useEffect(() => {
  fetchPoll();
}, []);

const fetchPoll = async () => {
  const res = await axios.get("http://localhost:5000/poll");
  console.log(res.data); // 🔥 DEBUG
  setPoll(res.data);
};

 const handleVote = async (index) => {
  try {
    await axios.post("http://localhost:5000/vote-poll", {
      roll,
      optionIndex: index
    });

    setSelectedOption(index); // ⭐ highlight selected
    alert("Voted ✅");
    fetchPoll();
  } catch (err) {
    alert(err.response.data.message);
  }
};

  if (!poll) return <p>Loading...</p>;

   return (
  <div style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0c695f, #0f172a)",
    color: "white",
    padding: "20px"
  }}>

    <div style={{
      width: "100%",
      maxWidth: "420px",
      background: "linear-gradient(135deg, #1e293b, #0f172a)",
      padding: "25px",
      borderRadius: "18px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      animation: "fadeUp 0.4s ease"
    }}>

      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
        <h2 style={{
          color: "#ffffff",
          textShadow: "0 0 10px #000000",
          margin: 0
        }}>
          🗳️ Poll
        </h2>


      </div>

      {/* Question */}
      <h3 style={{
        textAlign: "center",
        marginBottom: "20px"
      }}>
        {poll.question}
      </h3>

      {/* Options */}
      {poll.options.map((opt, i) => {
        const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);
        const percent = totalVotes
          ? ((opt.votes / totalVotes) * 100).toFixed(0)
          : 0;

        return (
          <div
            key={i}
        onClick={() => {
  if (selectedOption === null) {
    handleVote(i);
  } else {
    alert("You already voted ❌");
  }
}}
      style={{
  padding: "14px",
  marginBottom: "12px",
  borderRadius: "12px",
  cursor: "pointer",
  background: selectedOption === i
    ? "linear-gradient(135deg, #224ec5, #a31629)" // ✅ selected
    : "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  transition: "0.3s",
  border: selectedOption === i
    ? "2px solid #4ade80"
    : "none",
  boxShadow: selectedOption === i
    ? "0 0 15px #22c55e"
    : "none"
}}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.boxShadow = "0 0 15px #22c55e";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >

            {/* Text Row */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px"
            }}>
              <span>{opt.text}</span>
              <span style={{ color: "#94a3b8" }}>{opt.votes}</span>
            </div>

            {/* Progress Bar */}
            <div style={{
              height: "6px",
              background: "#1e293b",
              borderRadius: "10px",
              marginTop: "6px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${percent}%`,
                height: "100%",
                background: "linear-gradient(90deg, #22c5c5, #4ade80)",
                transition: "0.5s"
              }} />
            </div>

            {/* Percentage */}
            <div style={{
              textAlign: "right",
              fontSize: "11px",
              marginTop: "4px",
              color: "#cbd5f5"
            }}>
              {percent}%
            </div>

          </div>
        );
      })}
      <button
    onClick={() => navigate("/dashboard")}
    style={{
      padding: "10px 20px",
      borderRadius: "10px",
      border: "none",
      background: "#334155",
      color: "white",
      cursor: "pointer",
      transition: "0.3s"
    }}
    onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
    onMouseLeave={e => e.target.style.transform = "scale(1)"}
  >
    ⬅ Back
  </button>

    </div>

    {/* Animation */}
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
export default Poll;