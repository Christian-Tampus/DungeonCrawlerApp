/*
==================================================
Last Updated: 12/22/2026
Updated By: Christian Tampus
Version: [1]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] App.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {useEffect, useState} from "react";

/*
==================================================
TypeScript union type named 'Status' that restricts a variable or property to one of four exact string values ("checking", "connected", "unavailable", or "offline")
==================================================
*/
type Status = "checking" | "connected" | "unavailable" | "offline";

/*
==================================================
This code creates a type-safe dictionary object named 'messages' using TypeScript's built-in Record<Keys, Type> utility type, it guarantees that every possible value in the 'Status' union has a corresponding display string
==================================================
*/
const messages: Record<Status, string> = {
  checking: "Checking The Connection...",
  connected: "API Online, PostgreSQL Connected!",
  unavailable: "API Online, PostgreSQL Unavailable!",
  offline: "Could Not Reach The API!",
};

export default function App() {
  const [STATUS, setSTATUS] = useState<Status>("checking");

  async function checkConnection() {
    setSTATUS("checking");
    try {
      const RESPONSE = await fetch("/api/test");
      const DATA = await RESPONSE.json();

      if (DATA.api !== "online") {
        throw new Error("Invalid API Response!");
      }

      setSTATUS(DATA.database === "connected" ? "connected" : "unavailable");
    } catch {
      setSTATUS("offline");
    }
  }

  useEffect(() => {
    void checkConnection();
  }, []);

  return (
    <main>
      <img src="/images/gate.svg" alt="" width="96" height="96"/>
      <h1>Dungeon Crawler App</h1>
      <p role="status" className={STATUS}>{messages[STATUS]}</p>
      <button onClick={checkConnection} disabled={STATUS === "checking"}>Check Again</button>
    </main>
  );
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] App.tsx: Program End!");