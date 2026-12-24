/*
==================================================
Last Updated: 12/24/2026
Updated By: Christian Tampus
Version: [2]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] MainScreen.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {useState} from "react";
import {playHoverSFX, playButtonClickSFX} from "../SoundEffects";

/*
==================================================
Component: MainScreen (Main screen component for the Dungeon Crawler App)
==================================================
*/
export default function MainScreen() {
    const [FINISHED_LOGIN_ANIMATION, setFINISHED_LOGIN_ANIMATION] = useState<boolean>(false);

    return (
        <div id="MainScreenDiv">
            MAIN SCREEN HERE! MAKE SURE TO DO THE LINK START SAO STYLE LOGIN ANIMATION BEFORE SHOWING GameScreen COMPONENT!
        </div>
    );
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] MainScreen.tsx: Program End!");