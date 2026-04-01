import React, { useState } from "react";
import AdminNavbar from "../admin/AdminNavbar";
import Dashboard from "../admin/Dashboard";
import Users from "../admin/Users";
import Blogs from "../admin/Blogs";

const AdminApp = () => {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar setPage={setPage} />

      {page === "dashboard" && <Dashboard />}
      {page === "users" && <Users />}
      {page === "blogs" && <Blogs />}
    </div>
  );
};

export default AdminApp;