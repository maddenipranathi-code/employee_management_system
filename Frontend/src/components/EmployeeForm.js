import React, { useState } from "react";
import axios from "axios";

function EmployeeForm() {

  const [employee, setEmployee] = useState({
    name: "",
    role: "",
    salary: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!employee.name || !employee.role || !employee.salary){
      alert("All fields required");
      return;
    }

    await axios.post("http://localhost:5000/employees/add", employee);
    alert("Employee Added");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="role"
        placeholder="Role"
        onChange={handleChange}
      />

      <input
        type="number"
        name="salary"
        placeholder="Salary"
        onChange={handleChange}
      />

      <button type="submit">Add Employee</button>

    </form>
  );
}

export default EmployeeForm;