
/* =========================================
   WHApp — CHRISTMAS INTERACTIONS 2026
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("WelcomeHub Christmas Edition loaded! 🎄");

    /* 1. CHRISTMAS SNOW */

    const snowStyle = document.createElement("style");

    snowStyle.textContent = `
        .christmas-snow {
            position: fixed;
            top: -20px;
            z-index: 9998;
            pointer-events: none;
            color: white;
            opacity: 0.8;
            animation: snowFall linear forwards;
            text-shadow: 0 0 8px white;
        }

        @keyframes snowFall {
            0% {
                transform: translateY(-20px) rotate(0deg);
                opacity: 0;
            }

            10% {
                opacity: 0.85;
            }

            90% {
                opacity: 0.75;
            }

            100% {
                transform: translateY(110vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;

    document.head.appendChild(snowStyle);

    const snowEnabled = !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function createSnowflake() {
        const snowflake = document.createElement("div");

        snowflake.className = "christmas-snow";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.fontSize = (10 + Math.random() * 15) + "px";
        snowflake.style.animationDuration = (6 + Math.random() * 9) + "s";

        document.body.appendChild(snowflake);

        snowflake.addEventListener("animationend", () => {
            snowflake.remove();
        });
    }

    if (snowEnabled) {
        for (let i = 0; i < 35; i++) {
            setTimeout(createSnowflake, i * 180);
        }

        setInterval(createSnowflake, 450);
    }

    /* 2. SANTA HO HO HO SOUND */

    let lastSantaSound = 0;

    function playSantaSound() {
        if (!("speechSynthesis" in window)) return;

        const now = Date.now();

        // Avoid overlapping Santa voices.
        if (now - lastSantaSound < 1800) return;

        lastSantaSound = now;

        const santa = new SpeechSynthesisUtterance(
            "Ho, ho, ho!"
        );

        santa.pitch = 0.65;
        santa.rate = 0.78;
        santa.volume = 0.8;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(santa);
    }

    /* 3. GOLDEN CLICK GLOW */

    function createGlow(x, y) {
        const glow = document.createElement("div");

        glow.className = "click-glow";

        glow.style.left = x + "px";
        glow.style.top = y + "px";

        document.body.appendChild(glow);

        glow.addEventListener("animationend", () => {
            glow.remove();
        });
    }

    /* 4. GLOBAL CHRISTMAS INTERACTION */

    document.addEventListener("pointerdown", (event) => {

        createGlow(event.clientX, event.clientY);

        playSantaSound();

    });

});
