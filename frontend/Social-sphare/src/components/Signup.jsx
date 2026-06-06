import { useState } from "react";
import api from "../services/api";

function Signup({ setCurrentUser }) {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const createAccount = async (event) => {
    event.preventDefault();

    try {
      const response = await api.post("/auth/signup", {
        username: userName,
        email: userEmail,
        password: userPassword,
      });

      localStorage.setItem("user", JSON.stringify(response.data));

      setCurrentUser(response.data);

      alert("Account created successfully");
    } catch (error) {
      console.log(error);
      alert("Unable to create account");
    }
  };

  return (
    <div className="auth-card">
      <h2>Create Your Account</h2>

      <form onSubmit={createAccount}>
        <input
          type="text"
          placeholder="Enter username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter email"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create password"
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
          required
        />

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}

export default Signup;
