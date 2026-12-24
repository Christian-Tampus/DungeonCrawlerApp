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
console.log("[SYSTEM MESSAGE] SoundEffects.ts: Program Start!");

/*
==================================================
Sound EffectAssets
==================================================
*/
const HOVER_SFX = new Audio("/sounds/hoverSFX.mp3");
const BUTTON_CLICK_SFX = new Audio("/sounds/buttonClickSFX.mp3");
const LOGIN_SCREEN_MUSIC = new Audio("/sounds/loginScreenMusic.mp3");

/*
==================================================
Sound Effect Assets Configuration
==================================================
*/
HOVER_SFX.loop = false;
HOVER_SFX.volume = 1;
BUTTON_CLICK_SFX.loop = false;
BUTTON_CLICK_SFX.volume = 1;
LOGIN_SCREEN_MUSIC.loop = true;
LOGIN_SCREEN_MUSIC.volume = 0.2;

/*
==================================================
Play Sound Effect Helper Function
==================================================
*/
function playSFX(sound: HTMLAudioElement): void {
    sound.currentTime = 0;
    sound.play().catch(error => {
        if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("[SYSTEM ERROR] SoundEffects.tsx: " + error);
        }
    })
}

/*
==================================================
Export playLoginScreenMusic() Sound Effect Function
==================================================
*/
export function playLoginScreenMusic(): void {
    LOGIN_SCREEN_MUSIC.play().catch(error => {
        if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("[SYSTEM ERROR] SoundEffects.tsx: " + error);
        }
    });
    //Uncomment Me For Debugging!
    //console.log("[SYSTEM MESSAGE] SoundEffects.ts: Play Login Screen Music!");
}

/*
==================================================
Export stopLoginScreenMusic() Sound Effect Function
==================================================
*/
export function stopLoginScreenMusic(): void {
    LOGIN_SCREEN_MUSIC.pause();
    LOGIN_SCREEN_MUSIC.currentTime = 0;
    //Uncomment Me For Debugging!
    //console.log("[SYSTEM MESSAGE] SoundEffects.ts: Stop Login Screen Music!");
}

/*
==================================================
Export playHoverSFX() Sound Effect Function
==================================================
*/
export function playHoverSFX(): void {
    playSFX(HOVER_SFX);
    //Uncomment Me For Debugging!
    //console.log("[SYSTEM MESSAGE] SoundEffects.ts: Play Hover SFX!");
}

/*
==================================================
Export playButtonClickSFX() Sound Effect Function
==================================================
*/
export function playButtonClickSFX(): void {
    playSFX(BUTTON_CLICK_SFX);
    //Uncomment Me For Debugging!
    //console.log("[SYSTEM MESSAGE] SoundEffects.ts: Play Button Click SFX!");
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] SoundEffects.ts: Program End!");