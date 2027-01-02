import { useState, useEffect } from "react";

function EmployeeCount() {
  const [total, setTotal] = useState(null);   // the count from the server
  const [error, setError] = useState("");

  // runs once: calls the count REST API and saves the answer
  useEffect(() => {
    fetch("/api/persons/count")
      .then(response => response.json())
      .then(data => setTotal(data.totalDocuments))
      .catch(() => setError("Could not reach the server"));
  }, []);

  return (
    <div style={{ border: "2px solid green", borderRadius: "10px", padding: "10px",
                  width: "260px", margin: "15px auto" }}>
      <h3>Total Employees</h3>
      {error ? <p style={{ color: "red" }}>{error}</p>
             : <p style={{ fontSize: "40px", margin: 0 }}><b>{total ?? "Loading..."}</b></p>}
    </div>
  );
}

export default EmployeeCount;