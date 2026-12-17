
document.addEventListener("DOMContentLoaded", () => {
    console.log("WelcomeHub Christmas Edition 2027 🎄");

    // Santa's recorded sound
    const santaSound = new Audio(
        "https://orangefreesounds.com/wp-content/uploads/2024/12/Ho-ho-ho-santa-claus-sound-effect.mp3"
    );
    santaSound.preload = "auto";
    santaSound.volume = 0.8;

    // Add snow and glow styles directly
    const style = document.createElement("style");
    style.textContent = `
        .christmas-snow {
            position: fixed;
            top: -25px;
            z-index: 9999;
            color: white;
            pointer-events: none;
            user-select: none;
            line-height: 1;
            animation: welcomeSnowFall linear forwards;
            text-shadow: 0 0 5px #ffffffaa;
        }

        @keyframes welcomeSnowFall {
            0% {
                transform: translate3d(0, -20px, 0) rotate(0deg);
                opacity: 0;
            }
            10% { opacity: 0.9; }
            90% { opacity: 0.8; }
            100% {
                transform: translate3d(35px, 110vh, 0) rotate(360deg);
                opacity: 0;
            }
        }

        .click-glow {
            position: fixed;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #ffd76a;
            box-shadow: 0 0 18px 10px #ffd76a88;
            pointer-events: none;
            z-index: 10000;
            transform: translate(-50%, -50%);
            animation: welcomeGlow 650ms ease-out forwards;
        }

        @keyframes welcomeGlow {
            to {
                opacity: 0;
                transform: translate(-50%, -50%) scale(3);
            }
        }
    `;
    document.head.appendChild(style);

    // Golden click glow
    function createGlow(x, y) {
        const glow = document.createElement("div");
        glow.className = "click-glow";
        glow.style.left = x + "px";
        glow.style.top = y + "px";
        document.body.appendChild(glow);

        glow.addEventListener("animationend", () => glow.remove());
    }

    // Create falling snow
    function createSnowflake() {
        const snow = document.createElement("div");
        snow.className = "christmas-snow";
        snow.textContent = "❄";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.fontSize = (8 + Math.random() * 13) + "px";
        snow.style.opacity = 0.4 + Math.random() * 0.6;
        snow.style.animationDuration = (7 + Math.random() * 8) + "s";

        document.body.appendChild(snow);

        snow.addEventListener("animationend", () => snow.remove());
    }

    // Start snowfall
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(createSnowflake, 300);
    }

    // Click effects and Santa sound
    let lastPlayed = 0;

    document.addEventListener("pointerdown", (event) => {
        createGlow(event.clientX, event.clientY);

        if (Date.now() - lastPlayed < 1800) return;
        lastPlayed = Date.now();

        santaSound.currentTime = 0;
        santaSound.play().catch(error => {
            console.log("Santa sound unavailable:", error);
        });
    });
});
