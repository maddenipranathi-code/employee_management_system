import React from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h1 className="title">Employee Management System</h1>

      <div className="card">
        <EmployeeForm />
      </div>

      <div className="card">
        <EmployeeList />
      </div>

    </div>
  );
}

export default App;