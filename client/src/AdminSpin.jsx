import { useState } from "react";
import axios from "axios";

function AdminSpin() {
  const [options, setOptions] = useState(["", ""]);

  const handleChange = (value, index) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const removeOption = (index) => {
    const updated = options.filter((_, i) => i !== index);
    setOptions(updated);
  };

  const handleCreate = async () => {
    const clean = options.filter(o => o.trim() !== "");

    await axios.post("http://localhost:5000/create-spin", {
      options: clean
    });

    alert("Spin Wheel Created 🎡");
    setOptions(["", ""]);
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

const title = {
  marginBottom: "20px",
  textAlign: "center"
};

const row = {
  display: "flex",
  gap: "8px",
  alignItems: "center"
};

const input = {
  flex: 1,
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #1f2937",
  background: "#020617",
  color: "#e5e7eb",
  marginBottom: "10px"
};

const removeBtn = {
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  background: "#ef4444",
  color: "white",
  cursor: "pointer"
};

const addBtn = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px dashed #374151",
  background: "transparent",
  color: "#9ca3af",
  cursor: "pointer"
};

const btn = {
  width: "100%",
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  background: "#7c3aed",
  color: "white",
  cursor: "pointer",
  fontWeight: "500",
  marginTop: "12px"
};
  return (
    <div style={container}>
      <div style={panel}>

        <h2 style={title}>Create Spin Wheel 🎡</h2>

        {options.map((opt, i) => (
          <div key={i} style={row}>
            <input
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => handleChange(e.target.value, i)}
              style={input}
            />

            {options.length > 2 && (
              <button onClick={() => removeOption(i)} style={removeBtn}>
                ✖
              </button>
            )}
          </div>
        ))}

        <button onClick={addOption} style={addBtn}>
          + Add Option
        </button>

        <button style={btn} onClick={handleCreate}>
          Create Wheel
        </button>

      </div>
    </div>
  );
}

export default AdminSpin;