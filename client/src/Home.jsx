import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
const container = {
  minHeight: "100vh",
  background: "linear-gradient(270deg, #020617, #0f172a, #020617)",
  backgroundSize: "400% 400%",
  animation: "gradientMove 10s ease infinite",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  overflow: "hidden",
  color: "white"
};

const glow = {
  position: "absolute",
    zIndex: 1, 
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(124,58,237,0.3), transparent)",
  top: "20%",
  left: "30%",
  filter: "blur(80px)",
  animation: "float 6s ease-in-out infinite"
};

const card = {
  zIndex: 2,
  padding: "45px",
  borderRadius: "18px",
  background: "rgba(17,24,39,0.7)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,0.05)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
  textAlign: "center",
  animation: "fadeIn 0.6s ease, floatCard 4s ease-in-out infinite",
  transition: "0.3s"
};
const title = {
  fontSize: "40px",
  marginBottom: "10px",
  background: "linear-gradient(90deg, #7c3aed, #38bdf8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow: "0 0 20px rgba(124,58,237,0.6)"
};

const subtitle = {
  fontSize: "14px",
  color: "#94a3b8",
  marginBottom: "30px"
};

const btnContainer = {
  display: "flex",
  gap: "15px",
  justifyContent: "center"
};

const btnPrimary = {
  padding: "12px 24px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.1)", // 👈 HERE
  background: "linear-gradient(135deg, #7c3aed, #6366f1)",
  color: "white",
  cursor: "pointer",
  fontSize: "14px",
  transition: "0.3s",
  boxShadow: "0 0 20px rgba(124,58,237,0.5)"
};

const btnSecondary = {
  padding: "12px 24px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "transparent",
  color: "#e5e7eb",
  cursor: "pointer",
  fontSize: "14px",
  transition: "0.3s"
};
  return (
    <div style={container}>

      {/* Background Glow */}
     <div style={glow}></div>

<div style={{
  position: "absolute",
  width: "300px",
  height: "300px",
  background: "radial-gradient(circle, rgba(56,189,248,0.25), transparent)",
  top: "60%",
  left: "70%",
  filter: "blur(80px)",
  animation: "float 8s ease-in-out infinite"
}} />

<div style={{
  position: "absolute",
  width: "250px",
  height: "250px",
  background: "radial-gradient(circle, rgba(34,197,94,0.2), transparent)",
  top: "10%",
  left: "80%",
  filter: "blur(80px)",
  animation: "float 10s ease-in-out infinite"
}} />
      <div className="particles"></div>
  <div
  style={card}
  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 80px rgba(124,58,237,0.4)"}
  onMouseLeave={e => e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.6)"}
>
        {/* Title */}
        <h1 style={title}> PickNPlan</h1>

        {/* Typing Subtitle */}
        <p style={subtitle} className="typing">
          Smart Activity Management System
        </p>

        {/* Buttons */}
        <div style={btnContainer}>
          <button
            style={btnPrimary}
            onClick={() => navigate("/student-signup")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.08)";
              e.target.style.boxShadow = "0 0 25px rgba(124,58,237,0.7)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 0 20px rgba(124,58,237,0.5)";
            }}
          >
            👨‍🎓 Student
          </button>

          <button
            style={btnSecondary}
            onClick={() => navigate("/admin-signup")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.08)";
              e.target.style.boxShadow = "0 0 20px rgba(56,189,248,0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            🛠️ Admin
          </button>
        </div>

      </div>

      {/* Animations */}
      <style>{`
      @keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes floatCard {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
  100% { transform: translateY(0px); }
}
      .particles {
  position: absolute;
  width: 100%;
  height: 100%;
    z-index: 0;   
  background-image: radial-gradient(#38bdf8 1px, transparent 1px);
  background-size: 40px 40px;
  opacity: 0.08;
  animation: moveParticles 20s linear infinite;
}

@keyframes moveParticles {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-200px);
  }
}
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .typing {
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid #38bdf8;
          width: 0;
          animation: typing 3s steps(30, end) forwards, blink 0.7s infinite;
        }

        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }

        @keyframes blink {
          50% { border-color: transparent }
        }
      `}</style>

    </div>
  );
}

export default Home;