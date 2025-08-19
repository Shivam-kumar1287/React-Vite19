import { useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged out");
    navigate("/login");
  };

  return (
    <div>
      <h1>Home</h1>
      <button onClick={() => navigate("/login")}>Login</button>
      <button onClick={() => navigate("/register")}>Register</button>
      <button onClick={() => navigate("/forgot")}>Forgot Password</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

