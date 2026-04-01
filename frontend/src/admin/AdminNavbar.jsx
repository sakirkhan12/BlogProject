import React from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const AdminNavbar = ({ setPage }) => {

      const navigate = useNavigate();
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      
      {/* Left Side - Logo / Title */}
      <div className="text-xl font-bold tracking-wide">
        Admin Panel
      </div>

      {/* Center Menu */}
      <div className="flex gap-6">
        <button
          onClick={() => setPage("dashboard")}
          className="hover:text-blue-400 transition"
        >
          Dashboard
        </button>

        <button
          onClick={() => setPage("users")}
          className="hover:text-blue-400 transition"
        >
          Users
        </button>

        <button
          onClick={() => setPage("blogs")}
          className="hover:text-blue-400 transition"
        >
          Blogs
        </button>
      </div>

      {/* Right Side - Logout */}
      <button
        onClick={() => {
           Cookies.remove("token"); // cookie delete
             navigate("/login");
        }}
        className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default AdminNavbar;