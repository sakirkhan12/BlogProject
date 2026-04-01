import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DeleteModal from "./DeleteModel";

const API = "http://localhost:5000/api";

export default function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  const fetchMyBlogs = async () => {
    try {
      const res = await axios.get(`${API}/blogs/my`, {
        withCredentials: true,
      });
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(`${API}/blogs/${id}`, {
        withCredentials: true,
      });
      fetchMyBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Publish Blog
  const publishBlog = async (id) => {
    try {
      await axios.put(
        `${API}/blogs/publish/${id}`,
        {},
        { withCredentials: true }
      );

      alert("Your post is published ✅");
      fetchMyBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Blogs</h1>

      {blogs.map((b) => (
        <div
          key={b._id}
          className="bg-white p-4 mb-3 shadow flex justify-between items-center"
        >
          {/* Left side */}
          <div>
            <h2 className="font-semibold">{b.title}</h2>
          </div>

          {/* Right buttons */}
          <div className="flex gap-2">
            {/* ✅ Publish button always visible */}
            <button
              onClick={() => publishBlog(b._id)}
              className="bg-green-500 text-white px-3"
            >
              Publish
            </button>

            <button
              onClick={() => navigate(`/edit/${b._id}`)}
              className="bg-yellow-400 px-3"
            >
              Edit
            </button>

            <button
              onClick={() => setDeleteId(b._id)}
              className="bg-red-500 text-white px-3"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Delete Modal */}
      {deleteId && (
        <DeleteModal
          onConfirm={() => deleteBlog(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}