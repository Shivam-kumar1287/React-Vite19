import { useState } from "react";
import axios from "axios";

export default function Forgot() {
  const [email, setEmail] = useState("");

  const handleForgot = async () => {
    await axios.post("http://localhost:4000/forgot", { email });
    alert("Check console for reset link");
  };

  return (
    <div>
      <h2>Forgot Password</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button onClick={handleForgot}>Send Reset Link</button>
    </div>
  );
}
