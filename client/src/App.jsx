import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem("jwtToken") || "");
  const [protectedData, setProtectedData] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) loadProtectedData(token);
    // Restore the session once when the app starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Something went wrong.");

      if (mode === "register") {
        setMessage(data.message);
        setMode("login");
        setPassword("");
      } else {
        localStorage.setItem("jwtToken", data.token);
        setToken(data.token);
        setMessage(data.message);
        await loadProtectedData(data.token);
      }
    } catch (err) {
      setError(err.message || "Could not connect to the server. Is it running?");
    } finally {
      setLoading(false);
    }
  }

  async function loadProtectedData(currentToken) {
    try {
      const response = await fetch(`${API_URL}/api/protected`, {
        headers: { Authorization: `Bearer ${currentToken}` }
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Could not access protected route.");
      setProtectedData(data);
      setError("");
    } catch (err) {
      localStorage.removeItem("jwtToken");
      setToken("");
      setProtectedData(null);
      setError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem("jwtToken");
    setToken("");
    setProtectedData(null);
    setMessage("You have been logged out.");
    setError("");
    setPassword("");
  }

  return (
    <main className="page">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <section className="auth-card">
        <div className="brand-mark">🔐</div>
        <p className="eyebrow">SECURE ACCESS DEMO</p>
        <h1>JWT Authentication</h1>
        <p className="subtitle">Register, log in, and access your protected space.</p>

        {token && protectedData ? (
          <div className="dashboard">
            <div className="success-icon">✓</div>
            <h2>You're authenticated!</h2>
            <p className="welcome">{protectedData.message}</p>
            <div className="info-box">
              <span>Signed in as</span>
              <strong>{protectedData.user.username}</strong>
            </div>
            <div className="token-status"><span className="status-dot" /> JWT saved in localStorage</div>
            <button className="primary-button" onClick={logout}>Logout</button>
          </div>
        ) : (
          <>
            <div className="tabs">
              <button className={mode === "login" ? "tab active" : "tab"} onClick={() => { setMode("login"); setMessage(""); setError(""); }}>Login</button>
              <button className={mode === "register" ? "tab active" : "tab"} onClick={() => { setMode("register"); setMessage(""); setError(""); }}>Register</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="username">Username</label>
              <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" autoComplete="username" required minLength={3} />
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={6} />
              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? "Please wait..." : mode === "register" ? "Create account" : "Login securely"}
              </button>
            </form>
            {message && <p className="message success-message">{message}</p>}
            {error && <p className="message error-message">{error}</p>}
            <p className="switch-text">
              {mode === "login" ? "New here? " : "Already registered? "}
              <button className="text-button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setMessage(""); setError(""); }}>
                {mode === "login" ? "Create an account" : "Login"}
              </button>
            </p>
          </>
        )}
        <p className="footer-note">Powered by Express.js · React · JSON Web Tokens</p>
      </section>
    </main>
  );
}
