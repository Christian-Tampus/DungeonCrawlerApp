/*
==================================================
Last Updated: 12/23/2026
Updated By: Christian Tampus
Version: [2]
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
createRoot(document.getElementById("mainRootDiv")!).render(<App/>);

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] main.tsx: Program End!");