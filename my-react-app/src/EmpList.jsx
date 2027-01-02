import { useState, useEffect } from "react";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  // runs once when the component appears: gets all employees from the server
  useEffect(() => {
    fetch("/api/persons")
      .then(response => response.json())
      .then(data => setEmployees(data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h3>Employee List</h3>
      <table border="1" cellPadding="6" style={{ margin: "auto" }}>
        <thead>
          <tr><th>Name</th><th>Age</th><th>Gender</th><th>Salary</th></tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.name}</td><td>{emp.age}</td><td>{emp.gender}</td><td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;