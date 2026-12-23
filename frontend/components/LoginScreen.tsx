/*
==================================================
Last Updated: 12/23/2026
Updated By: Christian Tampus
Version: [1]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] LoginScreen.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {useState} from "react";
import CreateAccountScreen from "./CreateAccountScreen";

/*
==================================================
Component: LoginScreen (Login screen component for the Dungeon Crawler App)
==================================================
*/
export default function LoginScreen() {
    const [DISPLAY_CREATE_ACCOUNT_SCREEN, setDISPLAY_CREATE_ACCOUNT_SCREEN] = useState<boolean>(false);

    function toggleCreateAccountScreen(): void {
        setDISPLAY_CREATE_ACCOUNT_SCREEN((previousBoolean: boolean) => {
            return !previousBoolean;
        });
    }

    return (
        <div id="LoginScreenMainDiv">
            {DISPLAY_CREATE_ACCOUNT_SCREEN ? (<CreateAccountScreen/>) : (
                <div id="LoginScreenContainerDiv">
                    <form action="/api/login" method="POST" id="LoginScreenForm" autoComplete="off">
                        <div id="LoginScreenHeaderDiv">
                            <img id="LoginScreenGameIcon" src="/images/gameIcon.png"/>
                            <div id="LoginScreenHeaderTextContainerDiv">
                                <div id="LoginScreenHeaderTextMainTitle" title="Welcome To Dungeon Crawler App!">Welcome To Dungeon Crawler App!</div>
                                <div id="LoginScreenHeaderTextSubTitle" title="Login Screen">Login Screen</div>
                            </div>
                        </div>
                        <div id="LoginScreenInputsDiv">
                            <label className="LoginScreenLabel" htmlFor="username" title="Username">Username:</label>
                            <input className="LoginScreenInput" type="text" name="username" placeholder="Enter Username Here..." title="Enter Username Here..." required/>
                            <label className="LoginScreenLabel" htmlFor="password" title="Password">Password:</label>
                            <input className="LoginScreenInput" type="password" name="password" placeholder="Enter Password Here..." title="Enter Username Here..." required/>
                            <button className="LoginScreenButton" type="submit" title="Login">Login</button>
                            <button className="LoginScreenButton" type="button" title="Create Account" onClick={toggleCreateAccountScreen}>Create Account</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] LoginScreen.tsx: Program End!");