import { useEffect, useState } from "react";

type Status = "checking" | "connected" | "unavailable" | "offline";

const messages: Record<Status, string> = {
  checking: "Checking the connection…",
  connected: "API online · PostgreSQL connected",
  unavailable: "API online · PostgreSQL unavailable",
  offline: "Could not reach the API",
};

export default function App() {
  const [status, setStatus] = useState<Status>("checking");

  async function checkConnection() {
    setStatus("checking");
    try {
      const response = await fetch("/api/health");
      const data = await response.json();
      if (data.api !== "online") throw new Error("Invalid API response");
      setStatus(data.database === "connected" ? "connected" : "unavailable");
    } catch {
      setStatus("offline");
    }
  }

  useEffect(() => { void checkConnection(); }, []);

  return (
    <main>
      <img src="/images/gate.svg" alt="" width="96" height="96" />
      <h1>Dungeon Crawler</h1>
      <p role="status" className={status}>{messages[status]}</p>
      <button onClick={checkConnection} disabled={status === "checking"}>
        Check again
      </button>
    </main>
  );
}
