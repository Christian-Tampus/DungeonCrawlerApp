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
console.log("[SYSTEM MESSAGE] CreateAccountScreen.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {useState, type ChangeEvent, type SubmitEvent} from "react";
import {playHoverSFX, playButtonClickSFX} from "../SoundEffects";
import {MIN_USERNAME_LENGTH, MAX_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH} from "./usernamePasswordLengthLimits";

/*
==================================================
React props (properties) interface: 'toggleCreateAccountScreen()' is passed from the parent component down to this (child) component, allowing the parent component argument (function) to be executed inside the child
==================================================
*/
interface CreateAccountScreenProps {
    toggleLoginScreen: () => void;
    validateUsername: (event: ChangeEvent<HTMLInputElement>) => void;
    validatePassword: (event: ChangeEvent<HTMLInputElement>) => void;
    usernameInvalid: boolean;
    passwordInvalid: boolean;
}

/*
==================================================
Component: CreateAccountScreen (Create account screen component for the Dungeon Crawler App)
==================================================
*/
export default function CreateAccountScreen({toggleLoginScreen, validateUsername, validatePassword, usernameInvalid, passwordInvalid}: CreateAccountScreenProps) {
    const [IS_SUBMITTING, setIS_SUBMITTING] = useState<boolean>(false);

    async function handleCreateAccountSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const FORM = event.currentTarget;
        const DATA = Object.fromEntries(new FormData(FORM));

        setIS_SUBMITTING(true);

        try {
            const RESPONSE = await fetch(FORM.action, {
                method: FORM.method,
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(DATA)
            });

            const RESULT: {success: boolean, message: string} = await RESPONSE.json();

            console.log(RESULT.message);
            window.alert(RESULT.message);
        } catch {
            console.error("[SYSTEM ERROR] CreateAccountScreen.tsx: Create Account Failed!");
            window.alert("[SYSTEM ERROR] CreateAccountScreen.tsx: Create Account Failed!");
        }

        setIS_SUBMITTING(false);
    }

    return (
        <div id="CreateAccountScreenMainDiv">
            <div id="CreateAccountScreenContainerDiv">
                <form action="/api/createAccount" method="POST" id="CreateAccountForm" autoComplete="off" onSubmit={handleCreateAccountSubmit}>
                    <div id="CreateAccountScreenHeaderDiv">
                        <img id="CreateAccountScreenGameIcon" src="/images/gameIcon.png"/>
                        <div id="CreateAccountScreenHeaderTextContainerDiv">
                            <div id="CreateAccountScreenHeaderTextMainTitle" title="Welcome To Dungeon Crawler App!">Welcome To Dungeon Crawler App!</div>
                            <div id="CreateAccountScreenHeaderTextSubTitle" title="Create">Create</div>
                        </div>
                    </div>
                    <div id="CreateAccountScreenInputsDiv">
                        <label className="CreateAccountScreenLabel" htmlFor="username" title="Username">Username:</label>
                        <input className={usernameInvalid ? "CreateAccountScreenInputInvalid": " CreateAccountScreenInput"} type="text" id="CreateAccountUsername" name="username" placeholder="Enter Username Here..." title="Enter Username Here..." minLength={MIN_USERNAME_LENGTH} maxLength={MAX_USERNAME_LENGTH} readOnly={IS_SUBMITTING} onChange={validateUsername} required/>
                        <label className="CreateAccountScreenLabel" htmlFor="password" title="Password">Password:</label>
                        <input className={passwordInvalid ? "CreateAccountScreenInputInvalid" : "CreateAccountScreenInput"} type="password" id="CreateAccountPassword" name="password" placeholder="Enter Password Here..." title="Enter Password Here..." minLength={MIN_PASSWORD_LENGTH} maxLength={MAX_PASSWORD_LENGTH} readOnly={IS_SUBMITTING} onChange={validatePassword} required/>
                        <button className="CreateAccountScreenButton" type="submit" title="Create" onMouseEnter={playHoverSFX} onClick={() => {playButtonClickSFX();}} disabled={IS_SUBMITTING}>Create</button>
                        <button className="CreateAccountScreenButton" type="button" title="Return" onMouseEnter={playHoverSFX} onClick={() => {playButtonClickSFX(); toggleLoginScreen();}}>Return</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] CreateAccountScreen.tsx: Program End!");