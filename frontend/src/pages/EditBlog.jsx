import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
    image: null,
  });

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(`${API}/blogs/${id}`);
      setForm({
        title: res.data.title || "",
        content: res.data.content || "",
        image: null,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("content", form.content);

      if (form.image) {
        data.append("image", form.image);
      }

      await axios.put(`${API}/blogs/${id}`, data, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow rounded flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold">Edit Blog</h2>

        <input
          type="text"
          value={form.title}
          className="border p-2"
          placeholder="Title"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          value={form.content}
          className="border p-2"
          placeholder="Content"
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />

        <input
          type="file"
          onChange={(e) =>
            setForm({ ...form, image: e.target.files[0] })
          }
        />

        <button className="bg-green-500 text-white p-2 rounded">
          Update Blog
        </button>
      </form>
    </div>
  );
}