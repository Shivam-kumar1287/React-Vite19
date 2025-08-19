import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Reset() {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    await axios.post(`http://localhost:4000/reset/${token}`, { newPassword });
    alert("Password reset successful");
  };

  return (
    <div>
      <h2>Reset Password</h2>
      <input type="password" placeholder="New Password" onChange={(e) => setNewPassword(e.target.value)} />
      <button onClick={handleReset}>Reset Password</button>
    </div>
  );
}
