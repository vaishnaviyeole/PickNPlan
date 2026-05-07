import { useEffect, useState } from "react";
import axios from "axios";

function Records() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const res = await axios.get("http://localhost:5000/records");
    setRecords(res.data);
  };

  return (
    <div>
      <h2>📁 Activity History</h2>

      {records.map((r, i) => (
        <div key={i} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{r.title}</h3>
          <p>{r.description}</p>
          <p>👥 Participants: {r.participants}</p>
          <p>🏆 Winners: {r.winners.join(", ")}</p>
          <small>{r.date}</small>
        </div>
      ))}
    </div>
  );
}

export default Records;