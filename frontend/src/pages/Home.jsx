import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Swal from "sweetalert2";

const API = "http://localhost:5000/api";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  const fetchBlogs = async () => {
    const res = await axios.get(`${API}/blogs?page=${page}&limit=6`);
    setBlogs(res.data);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await axios.delete(`${API}/blogs/${id}`, {
        withCredentials: true,
      });

      fetchBlogs();
    }
  };

  // Publish function
  const publishBlog = async (id) => {
    try {
      await axios.put(
        `${API}/blogs/publish/${id}`,
        {},
        { withCredentials: true }
      );

      Swal.fire("Published!", "Your blog is published.", "success");
      fetchBlogs();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6 text-center">
          All Blogs
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <div
              key={b._id}
              className="bg-white p-4 rounded shadow cursor-pointer"
              onClick={() => navigate(`/blog/${b._id}`)}
            >
              <div className="w-full h-48 overflow-hidden rounded-lg bg-gray-200 flex items-center justify-center">
                <img
                  src={
                    b.image
                      ? `http://localhost:5000/${b.image.replace(/\\/g, "/")}`
                      : "https://via.placeholder.com/150"
                  }
                  className="w-full h-full object-cover"
                  alt="blog"
                />
              </div>

              <h2 className="font-bold mt-2">{b.title}</h2>

              {/* Published Badge */}
              {b.isPublished && (
                <span className="text-green-600 text-sm font-semibold">
                  Published
                </span>
              )}

              {/* Buttons */}
              <div className="flex gap-2 mt-3">

                {/* Publish Button (only if NOT published) */}
                {!b.isPublished && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      publishBlog(b._id);
                    }}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Publish
                  </button>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/edit/${b._id}`);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(b._id);
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 gap-4">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}