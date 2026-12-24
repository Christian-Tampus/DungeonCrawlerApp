/*
==================================================
Last Updated: 12/24/2026
Updated By: Christian Tampus
Version: [3]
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
import {useState} from "react";
import LoginScreen from "./components/LoginScreen";
import MainScreen from "./components/MainScreen";
import {playHoverSFX, playButtonClickSFX} from "./SoundEffects";

/*
==================================================
Component: App (Main application component for the Dungeon Crawler App)
==================================================
*/
export default function App() {
  const [LOGGED_IN, setLOGGED_IN] = useState<boolean>(false);

  return (
    <main>
      {LOGGED_IN == true ? <MainScreen/> : <LoginScreen/>}
    </main>
  );
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] App.tsx: Program End!");