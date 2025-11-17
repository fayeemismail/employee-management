import React from "react";
import { Link, useNavigate } from "react-router-dom";

const getUser = () => {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
};

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow p-3">
      <div className="container mx-auto flex justify-between">
        <div className="font-bold">Leave Management</div>
        <div className="space-x-4">
          {!user && <Link to="/login" className="text-sm">Login</Link>}
          {user && user.role === "employee" && <>
            <Link to="/employee" className="text-sm">Dashboard</Link>
            <Link to="/employee/apply" className="text-sm">Apply</Link>
            <Link to="/employee/leaves" className="text-sm">My Leaves</Link>
          </>}
          {user && user.role === "admin" && <>
            <Link to="/admin" className="text-sm">Admin</Link>
            <Link to="/admin/leaves" className="text-sm">All Leaves</Link>
          </>}
          {user && <button onClick={logout} className="text-sm">Logout</button>}
        </div>
      </div>
    </nav>
  );
}