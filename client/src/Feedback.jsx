import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Feedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [activityId, setActivityId] = useState("");
  const navigate = useNavigate();

  const roll = localStorage.getItem("roll");

  useEffect(() => {
    const id = localStorage.getItem("activityId");
    setActivityId(id);
  }, []);

  const submitFeedback = async () => {
    if (!rating) {
      alert("Give rating ❌");
      return;
    }

    try {
      await axios.post("http://localhost:5000/submit-feedback", {
        roll,
        activityId,
        rating,
        comment
      });

      alert("Feedback submitted ✅");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0c695f, #0f172a)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "white"
    }}>

      <div style={{
        width: "100%",
        maxWidth: "400px",
        padding: "25px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 0 40px rgba(0,0,0,0.6)",
        animation: "fadeIn 0.5s ease"
      }}>

        <h2 style={{
          textAlign: "center",
          marginBottom: "15px",
          color: "#ffffff",
          textShadow: "0 0 10px #000000"
        }}>
           Event Feedback
        </h2>

        {/* Stars */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          margin: "20px 0"
        }}>
          {[1,2,3,4,5].map((num) => (
            <span
              key={num}
              onClick={() => setRating(num)}
              onMouseEnter={() => setHover(num)}
              onMouseLeave={() => setHover(0)}
              style={{
                fontSize: "32px",
                cursor: "pointer",
                transition: "0.3s",
                transform: (hover || rating) >= num ? "scale(1.3)" : "scale(1)",
                color: (hover || rating) >= num ? "#facc15" : "#475569",
                textShadow: (hover || rating) >= num ? "0 0 10px #facc15" : "none"
              }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Comment */}
        <textarea
          placeholder="Share your experience..."
          onChange={(e) => setComment(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            background: "#0f172a",
            color: "white",
            marginTop: "10px"
          }}
        />

        {/* Submit Button */}
        <button
          onClick={submitFeedback}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(90deg, #22c55e, #4ade80)",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 0 15px #22c55e"
          }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        >
          Submit Feedback 
        </button>

        {/* Back */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "10px",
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
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(30px);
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

export default Feedback;