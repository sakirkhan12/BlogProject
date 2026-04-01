import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    Cookies.remove("token"); // cookie delete
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1
        className="font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        BlogApp
      </h1>

      <div className="flex gap-4 items-center">
        <button
          onClick={() => navigate("/create")}
          className="bg-green-500 px-3 py-1 rounded"
        >
          Create Blog
        </button>

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}