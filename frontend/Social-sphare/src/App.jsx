import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import CreatePost from "./components/CreatePost";
import Feed from "./components/Feed";
import "./App.css";

function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")),
  );

  const [showLogin, setShowLogin] = useState(true);

  if (!currentUser) {
    return (
      <div className="auth-container">
        <h1 className="app-title">SocialSphere</h1>

        {showLogin ? (
          <>
            <Login setCurrentUser={setCurrentUser} />

            <p>
              Don't have an account?{" "}
              <button onClick={() => setShowLogin(false)}>Sign Up</button>
            </p>
          </>
        ) : (
          <>
            <Signup setCurrentUser={setCurrentUser} />

            <p>
              Already have an account?{" "}
              <button onClick={() => setShowLogin(true)}>Login</button>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2>SocialSphere</h2>

        <div>
          <span>Welcome, {currentUser.username}</span>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              setCurrentUser(null);
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <CreatePost user={currentUser} />

      <Feed user={currentUser} />
    </div>
  );
}

export default App;
