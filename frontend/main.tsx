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
console.log("[SYSTEM MESSAGE] main.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {createRoot} from "react-dom/client";
import App from "./App";
import "./styles.css";

/*
==================================================
Create React root and render the application
==================================================
*/
createRoot(document.getElementById("root")!).render(<App/>);

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] main.tsx: Program End!");