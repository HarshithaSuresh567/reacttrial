import { Button } from "../ui/button";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b">
      <h1 className="text-xl font-bold">Todos App</h1>

      <div className="flex gap-4">
        {user ? (
          <Button onClick={handleLogout}>Sign Out</Button>
        ) : (
          <Button onClick={() => navigate("/login")}>Sign In</Button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
