import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await axios.post("/api/logout");
    logout();
    navigate("/login");
  };

  return (
    <button onClick={handleLogout} className="bg-red-500 p-2 rounded">
      Logout
    </button>
  );
}
