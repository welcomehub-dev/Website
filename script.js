
document.addEventListener("DOMContentLoaded", () => {

    console.log("WelcomeHub Christmas Edition 2027 🎄");

    // Real recorded Santa sound
    const santaSound = new Audio(
        "https://orangefreesounds.com/wp-content/uploads/2024/12/Ho-ho-ho-santa-claus-sound-effect.mp3"
    );

    santaSound.preload = "auto";
    santaSound.volume = 0.8;

    // Golden click glow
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

    // Falling snow
    function createSnowflake() {
        const snow = document.createElement("div");

        snow.className = "christmas-snow";
        snow.textContent = "❄";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.fontSize = (10 + Math.random() * 15) + "px";
        snow.style.animationDuration = (6 + Math.random() * 9) + "s";

        document.body.appendChild(snow);

        snow.addEventListener("animationend", () => snow.remove());
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(createSnowflake, 450);
    }

    // Play Santa recording on page taps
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
