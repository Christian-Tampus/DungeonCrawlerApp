/*
==================================================
Last Updated: 12/24/2026
Updated By: Christian Tampus
Version: [1]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] authentication.js: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import express from "express";
import {checkDatabase, createAccount, login} from "../database/db.js"

/*
==================================================
Constants
==================================================
*/
const ROUTER = express.Router();

/*
==================================================
Verify Database Connection Helper Function
==================================================
*/
async function verifyDatabaseConnection(response) {
    const DATABASE_CONNECTED = await checkDatabase();

    if (DATABASE_CONNECTED == false) {
        response.status(500).json(
            {
                success: false,
                message: "[SYSTEM MESSAGE] authentication.js: Database Connection Failed!"
            }
        );

        return false;
    }

    return true;
}

/*
==================================================
Validate Username & Password Helper Function
==================================================
*/
function validateUsernameAndPassword(request) {
    const REQUEST_BODY = request.body;

    const USERNAME = REQUEST_BODY.username;
    const PASSWORD = REQUEST_BODY.password;

    if (typeof USERNAME != "string" || typeof PASSWORD != "string") {
        return false;
    }

    const VALID_USERNAME_LENGTH = USERNAME.length >= 8 && USERNAME.length <= 99;
    const VALID_USERNAME_CHARACTERS = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(USERNAME);

    const VALID_PASSWORD_LENGTH = PASSWORD.length >= 8 && PASSWORD.length <= 99;
    const PASSWORD_HAS_UPPERCASE = /[A-Z]/.test(PASSWORD);
    const PASSWORD_HAS_LOWERCASE = /[a-z]/.test(PASSWORD);
    const PASSWORD_HAS_NUMBER  = /\d/.test(PASSWORD);
    const PASSWORD_HAS_SPECIAL_CHARACTER = /[\p{P}\p{S}]/u.test(PASSWORD);

    let validUsername = false;
    let validPassword = false;

    if (VALID_USERNAME_LENGTH && VALID_USERNAME_CHARACTERS) {
        validUsername = true;
    }

    if (VALID_PASSWORD_LENGTH && PASSWORD_HAS_UPPERCASE && PASSWORD_HAS_LOWERCASE && PASSWORD_HAS_NUMBER && PASSWORD_HAS_SPECIAL_CHARACTER) {
        validPassword = true;
    }

    if (validUsername == false || validPassword == false) {
        return false;
    }

    return true;
}

/*
==================================================
API: login
==================================================
*/
ROUTER.post("/login", async (request, response) => {
    console.log("[SYSTEM MESSAGE] authentication.js: /login API!");

    if (verifyDatabaseConnection(response) == false) {
        return;
    }

    const VALID_USERNAME_AND_PASSWORD = validateUsernameAndPassword(request);

    if (!VALID_USERNAME_AND_PASSWORD) {
        return response.status(400).json(
            {
                success: false,
                message: "[SYSTEM ERROR] authentication.js: Unable To Login Due To Invalid Username Or Password!"
            }
        );
    }

    const LOGIN_SUCCESS = await login(request.body.username, request.body.password);

    if (LOGIN_SUCCESS == false) {
        return response.status(500).json(
            {
                success: false,
                message: "[SYSTEM ERROR] authentication.js: Unable To Login Due To Invalid Username Or Password Or Internal Server Error!"
            }
        );
    }

    return response.status(200).json(
        {
            success: true,
            message: "[SYSTEM MESSAGE] authentication.js: Logged In Successfully!"
        }
    );
});

/*
==================================================
API: createAccount
==================================================
*/
ROUTER.post("/createAccount", async (request, response) => {
    console.log("[SYSTEM MESSAGE] authentication.js: /createAccount API!");

    if (verifyDatabaseConnection(response) == false) {
        return;
    }

    const VALID_USERNAME_AND_PASSWORD = validateUsernameAndPassword(request);

    if (!VALID_USERNAME_AND_PASSWORD) {
        return response.status(400).json(
            {
                success: false,
                message: "[SYSTEM ERROR] authentication.js: Unable To Create Account Due To Invalid Username Or Password!"
            }
        );
    }

    const CREATE_ACCOUNT_SUCCESS = await createAccount(request.body.username, request.body.password);

    if (CREATE_ACCOUNT_SUCCESS == false) {
        return response.status(500).json(
            {
                success: false,
                message: "[SYSTEM ERROR] authentication.js: Unable To Create Account Due To Invalid Username Or Password Or Internal Server Error!"
            }
        );
    }

    return response.status(200).json(
        {
            success: true,
            message: "[SYSTEM MESSAGE] authentication.js: Account Created Successfully!"
        }
    );
});

/*
==================================================
Export ROUTER
==================================================
*/
export default ROUTER;

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] authentication.js: Program End!");