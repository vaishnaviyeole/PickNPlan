import { useState } from "react";
import axios from "axios";

function AdminActivities() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState("");

const handleAdd = async () => {
  const rulesArray = rules.split(",").map(r => r.trim()); // 🔥 convert to array

  await axios.post("http://localhost:5000/add-activity", {
    title,
    description,
    rules: rulesArray
  });

  alert("Activity added ✅");

  setTitle("");
  setDescription("");
  setRules("");
};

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
  maxWidth: "500px",
  background: "#111827",
  padding: "25px",
  borderRadius: "12px",
  border: "1px solid #1f2937",
  boxShadow: "0 10px 40px rgba(0,0,0,0.7)"
};

const titleStyle = {
  marginBottom: "20px",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #1f2937",
  background: "#020617",
  color: "#e5e7eb"
};

const textarea = {
  ...input,
  minHeight: "80px",
  resize: "none"
};

const btn = {
  width: "100%",
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: "500",
  marginTop: "10px"
};

  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={titleStyle}>Add Activity</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={textarea}
        />

        <textarea
          placeholder="Rules (comma separated)"
          value={rules}
          onChange={(e) => setRules(e.target.value)}
          style={textarea}
        />

        <button style={btn} onClick={handleAdd}>
          Add Activity
        </button>

      </div>
    </div>
  );
}

export default AdminActivities;