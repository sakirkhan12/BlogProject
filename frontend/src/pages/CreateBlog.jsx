import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

export default function CreateBlog() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    image: null,
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    data.append("image", form.image);

    await axios.post(`${API}/blogs`, data, {
      withCredentials: true,
    });

    navigate("/home");
  };

  return (
    <div className="p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white p-6 shadow rounded flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Title"
          className="border p-2"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Content"
          className="border p-2"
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

        <button className="bg-blue-500 text-white p-2 rounded">
          Create
        </button>
      </form>
    </div>
  );
}