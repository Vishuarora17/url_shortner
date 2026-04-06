import React, { useState } from "react";
import axios from "axios";
import Login from "./components/Login";
import Register from "./components/Register";

axios.defaults.withCredentials = true;

const App: React.FC = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [count, setCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const createUrl = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/url/short", {
        originalUrl: url
      });

      setShortUrl(res.data.shortUrl);
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || "Error creating URL";
      alert(message);
    }
  };

  const getStats = async () => {
    const res = await axios.get("http://localhost:5000/api/url/stats");
    setCount(res.data.totalUrls);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleRegisterSuccess = () => {
    setShowRegister(false);
  };

  if (!isLoggedIn) {
    return (
      <div style={{ padding: "20px" }}>
        {showRegister ? (
          <Register onSuccess={handleRegisterSuccess} />
        ) : (
          <Login onSuccess={handleLoginSuccess} />
        )}
        <button onClick={() => setShowRegister(!showRegister)}>
          {showRegister ? "Already have an account? Login" : "Need an account? Register"}
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>URL Shortener</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={createUrl}>Create</button>

      <button onClick={getStats}>Get Count</button>

      <h3>Short URL: {shortUrl}</h3>
      <h3>Total URLs Created: {count}</h3>
    </div>
  );
};

export default App;