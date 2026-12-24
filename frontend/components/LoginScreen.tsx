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
console.log("[SYSTEM MESSAGE] LoginScreen.tsx: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {useState, useEffect, type ChangeEvent, type SubmitEvent} from "react";
import {playHoverSFX, playButtonClickSFX, playLoginScreenMusic, stopLoginScreenMusic} from "../SoundEffects";
import CreateAccountScreen from "./CreateAccountScreen";
import {MIN_USERNAME_LENGTH, MAX_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH} from "./usernamePasswordLengthLimits";

/*
==================================================
Component: LoginScreen (Login screen component for the Dungeon Crawler App)
==================================================
*/
export default function LoginScreen() {
    const [DISPLAY_CREATE_ACCOUNT_SCREEN, setDISPLAY_CREATE_ACCOUNT_SCREEN] = useState<boolean>(false);
    const [VALID_USERNAME, setVALID_USERNAME] = useState<boolean>(false);
    const [VALID_PASSWORD, setVALID_PASSWORD] = useState<boolean>(false);
    const [HAS_UPDATED_USERNAME, setHAS_UPDATED_USERNAME] = useState<boolean>(false);
    const [HAS_UPDATED_PASSWORD, setHAS_UPDATED_PASSWORD] = useState<boolean>(false);
    const [IS_SUBMITTING, setIS_SUBMITTING] = useState<boolean>(false);

    function toggleCreateAccountScreen(): void {
        setVALID_USERNAME(false);
        setVALID_PASSWORD(false);
        setHAS_UPDATED_USERNAME(false);
        setHAS_UPDATED_PASSWORD(false);
        setDISPLAY_CREATE_ACCOUNT_SCREEN((previousBoolean: boolean) => {
            return !previousBoolean;
        });
    }

    function validateUsername(event: ChangeEvent<HTMLInputElement>): void {
        setHAS_UPDATED_USERNAME(true);

        const USERNAME: string = event.currentTarget.value;
        const VALID_LENGTH: boolean = USERNAME.length >= MIN_USERNAME_LENGTH && USERNAME.length <= MAX_USERNAME_LENGTH;
        const VALID_CHARACTERS: boolean = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(USERNAME);

        let customValidityMessage: string = "";

        if (!VALID_LENGTH) {
            customValidityMessage += "• Username Must Be Between " + MIN_USERNAME_LENGTH + " And " + MAX_USERNAME_LENGTH + " Characters!";
        }

        if (!VALID_CHARACTERS) {
            if (customValidityMessage.length > 0) {
                customValidityMessage += "\n";
            }
            customValidityMessage += "• Username Must Start With A Letter Or Underscore And Contain Only Letters, Numbers, Or Underscores!";
        }

        event.currentTarget.setCustomValidity(customValidityMessage);

        if (customValidityMessage.length > 0) {
            event.currentTarget.reportValidity();
        }

        if (VALID_LENGTH && VALID_CHARACTERS) {
            setVALID_USERNAME(true);
        } else {
            setVALID_USERNAME(false);
        }
    }
    
    function validatePassword(event: ChangeEvent<HTMLInputElement>): void {
        setHAS_UPDATED_PASSWORD(true);

        const PASSWORD: string = event.currentTarget.value;
        const VALID_LENGTH: boolean = PASSWORD.length >= MIN_PASSWORD_LENGTH && PASSWORD.length <= MAX_PASSWORD_LENGTH;
        const HAS_UPPERCASE: boolean = /[A-Z]/.test(PASSWORD);
        const HAS_LOWERCASE: boolean = /[a-z]/.test(PASSWORD);
        const HAS_NUMBER: boolean = /\d/.test(PASSWORD);
        const HAS_SPECIAL_CHARACTER: boolean = /[\p{P}\p{S}]/u.test(PASSWORD);

        let customValidityMessage: string = "";

        if (!VALID_LENGTH) {
            customValidityMessage += "• Password Must Be Between " + MIN_PASSWORD_LENGTH + " And " + MAX_PASSWORD_LENGTH + " Characters!";
        }

        if (!HAS_UPPERCASE) {
            if (customValidityMessage.length > 0) {
                customValidityMessage += "\n";
            }
            customValidityMessage += "• Password Must Contain At Least One Uppercase Letter!";
        }

        if (!HAS_LOWERCASE) {
            if (customValidityMessage.length > 0) {
                customValidityMessage += "\n";
            }
            customValidityMessage += "• Password Must Contain At Least One Lowercase Letter!";
        }

        if (!HAS_NUMBER) {
            if (customValidityMessage.length > 0) {
                customValidityMessage += "\n";
            }
            customValidityMessage += "• Password Must Contain At Least One Number!";
        }

        if (!HAS_SPECIAL_CHARACTER) {
            if (customValidityMessage.length > 0) {
                customValidityMessage += "\n";
            }
            customValidityMessage += "• Password Must Contain At Least One Special Character!";
        }

        event.currentTarget.setCustomValidity(customValidityMessage);

        if (customValidityMessage.length > 0) {
            event.currentTarget.reportValidity();
        }

        if (VALID_LENGTH && HAS_UPPERCASE && HAS_LOWERCASE && HAS_NUMBER && HAS_SPECIAL_CHARACTER) {
            setVALID_PASSWORD(true);
        } else {
            setVALID_PASSWORD(false);
        }
    }

    async function handleLoginSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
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
            console.error("[SYSTEM ERROR] LoginScreen.tsx: Login Failed!");
            window.alert("[SYSTEM ERROR] LoginScreen.tsx: Login Failed!");
        }

        setIS_SUBMITTING(false);
    }

    useEffect(() => {
        playLoginScreenMusic();

        window.addEventListener("click", playLoginScreenMusic, {once: true});
        window.addEventListener("keydown", playLoginScreenMusic, {once: true});

        return () => {
            window.removeEventListener("click", playLoginScreenMusic);
            window.removeEventListener("keydown", playLoginScreenMusic);

            stopLoginScreenMusic();
        };
    }, []);

    return (
        <div id="LoginScreenMainDiv">
            {DISPLAY_CREATE_ACCOUNT_SCREEN ? (<CreateAccountScreen toggleLoginScreen={toggleCreateAccountScreen} validateUsername={validateUsername} validatePassword={validatePassword} usernameInvalid={HAS_UPDATED_USERNAME && !VALID_USERNAME} passwordInvalid={HAS_UPDATED_PASSWORD && !VALID_PASSWORD}/>) : (
                <div id="LoginScreenContainerDiv">
                    <form action="/api/login" method="POST" id="LoginScreenForm" autoComplete="off" onSubmit={handleLoginSubmit}>
                        <div id="LoginScreenHeaderDiv">
                            <img id="LoginScreenGameIcon" src="/images/gameIcon.png"/>
                            <div id="LoginScreenHeaderTextContainerDiv">
                                <div id="LoginScreenHeaderTextMainTitle" title="Welcome To Dungeon Crawler App!">Welcome To Dungeon Crawler App!</div>
                                <div id="LoginScreenHeaderTextSubTitle" title="Login">Login</div>
                            </div>
                        </div>
                        <div id="LoginScreenInputsDiv">
                            <label className="LoginScreenLabel" htmlFor="username" title="Username">Username:</label>
                            <input className={HAS_UPDATED_USERNAME && !VALID_USERNAME ? "LoginScreenInputInvalid": " LoginScreenInput"} type="text" name="username" placeholder="Enter Username Here..." title="Enter Username Here..." minLength={MIN_USERNAME_LENGTH} maxLength={MAX_USERNAME_LENGTH} readOnly={IS_SUBMITTING} onChange={validateUsername} required/>
                            <label className="LoginScreenLabel" htmlFor="password" title="Password">Password:</label>
                            <input className={HAS_UPDATED_PASSWORD && !VALID_PASSWORD ? "LoginScreenInputInvalid": " LoginScreenInput"}  type="password" name="password" placeholder="Enter Password Here..." title="Enter Password Here..." minLength={MIN_PASSWORD_LENGTH} maxLength={MAX_PASSWORD_LENGTH} readOnly={IS_SUBMITTING} onChange={validatePassword} required/>
                            <button className="LoginScreenButton" type="submit" title="Login" onMouseEnter={playHoverSFX} onClick={() => {playButtonClickSFX();}} disabled={IS_SUBMITTING}>Login</button>
                            <button className="LoginScreenButton" type="button" title="New Account" onMouseEnter={playHoverSFX} onClick={() => {playButtonClickSFX(); toggleCreateAccountScreen();}}>New Account</button>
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