import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome! Choose an action:</p>
      <Link className="btn btn-primary me-2" to="/employees">Manage Employees</Link>
    </div>
  );
};

export default Dashboard;
