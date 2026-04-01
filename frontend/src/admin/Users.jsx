import React, { useEffect, useState } from "react";
import API from "../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle block/unblock
  const toggleBlock = async (id) => {
    try {
      setLoadingId(id);
      await API.patch(`/admin/users/${id}/block`);
      fetchUsers();
    } catch (err) {
      console.log(err);
      alert("Action failed");
    } finally {
      setLoadingId(null);
    }
  };

  // Filter (hide admin + search)
  const filtered = users
    .filter((u) => u.role !== "admin") // 🚫 hide admin
    .filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User Management</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search users..."
        className="border p-2 mb-4 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((u) => (
              <tr key={u._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 capitalize">{u.role}</td>
                <td className="p-3">
                  {u.isBlocked ? (
                    <span className="text-red-500 font-semibold">
                      Blocked
                    </span>
                  ) : (
                    <span className="text-green-600 font-semibold">
                      Active
                    </span>
                  )}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => toggleBlock(u._id)}
                    disabled={loadingId === u._id}
                    className={`px-3 py-1 rounded text-white transition ${
                      u.isBlocked
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-blue-500 hover:bg-blue-600"
                    } disabled:opacity-50`}
                  >
                    {loadingId === u._id
                      ? "Processing..."
                      : u.isBlocked
                      ? "Unblock"
                      : "Block"}
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;