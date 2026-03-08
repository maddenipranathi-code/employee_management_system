import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList(){

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:5000/employees");
    setEmployees(res.data);
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map(emp => (
        <div key={emp._id}>
          <p>{emp.name} - {emp.role} - ₹{emp.salary}</p>
          <button onClick={()=>deleteEmployee(emp._id)}>Delete</button>
        </div>
      ))}

    </div>
  );
}

export default EmployeeList;