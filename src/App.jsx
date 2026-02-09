import { useState } from "react";
import "./App.css";

export default function App() {
  const [locked, setLocked] = useState(true);

  return (
    <div className="container">
      {locked ? (
        <div className="lock-card">
          <h1>System Access Restricted</h1>
          <p>Suspicious activity detected.</p>
          <button onClick={() => setLocked(false)}>
            Request Temporary Access
          </button>
        </div>
      ) : (
        <div className="success">
          <h1>Access Granted</h1>
          <p>System unlocked successfully.</p>
        </div>
      )}
    </div>
  );
}
