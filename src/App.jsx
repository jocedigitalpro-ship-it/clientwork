import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [locked, setLocked] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!locked) return;

    const timer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 1));
    }, 30);

    return () => clearInterval(timer);
  }, [locked]);

  return (
    <div
      className="page"
      style={{ backgroundImage: "url(/lock-bg.png)" }}
    >
      <div className="overlay"></div>

      <div className="modal">
        {locked ? (
          <>
            <div className="header">
              <span className="shield">🛡️</span>
              <h2>Administrator Login</h2>
            </div>

            <p className="info">
              A security assessment was interrupted due to suspicious activity.
              Please verify credentials to restore access.
            </p>

            <div className="progress">
              <div
                className="bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />

            <button onClick={() => setLocked(false)}>
              Login
            </button>

            <p className="support">
              Support Line: <strong>020 4549 4912</strong>
            </p>
          </>
        ) : (
          <>
            <div className="success">
              ✔
            </div>
            <h2>Access Granted</h2>
            <p className="info">
              The system has been restored successfully.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
