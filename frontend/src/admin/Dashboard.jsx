import React, { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [data, setData] = useState({
    totalUsers: 0,
    totalBlogs: 0,
    blockedUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/admin/dashboard");
        setData(res.data);
      } catch (err) {
        console.error(err.response?.data?.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const Card = ({ title, value, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
    </div>
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Total Users" value={data.totalUsers} color="text-blue-600" />
          <Card title="Total Blogs" value={data.totalBlogs} color="text-green-600" />
          <Card title="Blocked Users" value={data.blockedUsers} color="text-red-600" />
        </div>
      )}
    </div>
  );
};

export default Dashboard;