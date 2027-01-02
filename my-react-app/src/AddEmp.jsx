import { useState } from "react";

function AddEmployee() {
  const [formData, setFormData] = useState({ name: "", age: "", gender: "", salary: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/persons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert("Employee inserted successfully");
        setFormData({ name: "", age: "", gender: "", salary: "" });
      } else {
        alert("Failed to insert employee");
      }
    } catch (error) {
      alert("Unable to connect to server");
    }
  };

  return (
    <div>
      <h3>Add Employee</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <input name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
        <input name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} />
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default AddEmployee;