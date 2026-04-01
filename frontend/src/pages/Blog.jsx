import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios.get(`${API}/blogs/${id}`).then((res) => setBlog(res.data));
  }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <img src={blog.image} className="w-full h-80 object-cover" />
      <h1 className="text-3xl font-bold mt-4">{blog.title}</h1>
      <p className="mt-4">{blog.content}</p>
    </div>
  );
}