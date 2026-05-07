import { useState, useEffect } from "react";
import { Wheel } from "react-custom-roulette";
import axios from "axios";
import confetti from "canvas-confetti";
import { useNavigate } from "react-router-dom";

function SpinWheel() {
  const [activities, setActivities] = useState([]);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSpinData();
  }, []);

  const fetchSpinData = async () => {
    const res = await axios.get("http://localhost:5000/spin");

    const formatted = res.data.options.map((opt) => ({
      option: opt
    }));

    setActivities(formatted);
  };

  const handleSpin = () => {
    const randomIndex = Math.floor(Math.random() * activities.length);
    setPrizeIndex(randomIndex);
    setMustSpin(true);
  };

  const fireConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { y: 0.6 }
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0c695f, #0f172a)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      padding: "20px"
    }}>

      <h2 style={{
        marginBottom: "20px",
        fontSize: "20px",
        color: "#e2e8f0",
        fontWeight: "500"
      }}>
        Spin Wheel
      </h2>

      {/* Card */}
      <div style={{
        width: "100%",
        maxWidth: "340px",
        background: "rgba(30,41,59,0.5)",
        padding: "20px",
        borderRadius: "14px",
        backdropFilter: "blur(8px)",
        border: "1px solid #334155",
        textAlign: "center"
      }}>

        {/* Pointer */}
        <div style={{
          width: 0,
          height: 0,
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderBottom: "12px solid #64748b",
          margin: "0 auto -8px auto"
        }} />

        {/* Wheel */}
        {activities.length > 0 && (
          <div style={{
            padding: "16px",
            borderRadius: "50%",
            background: "#020617",
            border: "1px solid #334155",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <Wheel
              mustStartSpinning={mustSpin}
              prizeNumber={prizeIndex}
              data={activities}

              backgroundColors={[
                "#1e293b",
                "#334155"
              ]}

              textColors={["#f1f5f9"]}

              outerBorderColor="#475569"
              outerBorderWidth={6}

              innerBorderColor="#1e293b"
              innerBorderWidth={3}

              radiusLineColor="#0f172a"
              radiusLineWidth={1}

              fontSize={12}

              onStopSpinning={() => {
                setMustSpin(false);
                const winner = activities[prizeIndex].option;
                fireConfetti();
                setTimeout(() => alert(`🎉 ${winner}`), 300);
              }}
            />
          </div>
        )}

        {/* Spin Button */}
        <button
          onClick={handleSpin}
          style={{
            marginTop: "18px",
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#0c695f",
            color: "white",
            fontWeight: "500",
            cursor: "pointer",
            transition: "0.2s"
          }}
          onMouseEnter={e => e.target.style.opacity = "0.8"}
          onMouseLeave={e => e.target.style.opacity = "1"}
        >
          Spin
        </button>

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #475569",
            background: "transparent",
            color: "#cbd5f5",
            cursor: "pointer",
            transition: "0.2s"
          }}
          onMouseEnter={e => {
            e.target.style.background = "#1e293b";
          }}
          onMouseLeave={e => {
            e.target.style.background = "transparent";
          }}
        >
          Back
        </button>

      </div>
    </div>
  );
}

export default SpinWheel;