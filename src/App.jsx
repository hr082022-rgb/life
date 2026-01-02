// src/App.jsx
import { useState } from "react";
import "./App.css";
import SignupPage from "./SignupPage.jsx";
import LoginPage from "./LoginPage.jsx";

export default function App() {
  const [view, setView] = useState("signup");
  const [authed, setAuthed] = useState(!!localStorage.getItem("mock_token"));

  const logout = () => {
    localStorage.removeItem("mock_token");
    setAuthed(false);
    setView("login");
  };

  return (
    <div className="authBg">
      <div className="authWrap">
        <div className="brand">Pocket Life</div>

        <div className="topBar">
          {authed && (
            <button className="logoutBtn" type="button" onClick={logout}>
              로그아웃
            </button>
          )}
        </div>

        <div className="card">
          <div className="banner">
            <svg className="drop" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M32 6C24 18 16 26 16 38a16 16 0 0 0 32 0C48 26 40 18 32 6z" />
            </svg>
          </div>

          <div className="panel">
            {view === "signup" ? (
              <SignupPage onGoLogin={() => setView("login")} />
            ) : (
              <LoginPage
                onGoSignup={() => setView("signup")}
                onLoginSuccess={() => setAuthed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
