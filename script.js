// ===============================
// 💖 LOVE WEBSITE MASTER SCRIPT
// ===============================

// ===============================
// 📅 DATE CONFIG
// ===============================
const startDate = new Date("2026-01-20T00:00:00");

// ===============================
// 🎵 AUDIO SYSTEM
// ===============================
const audio = document.getElementById("ourSong");
const musicPlayer = document.getElementById("musicPlayer");
const btnPlayMusic = document.getElementById("btnPlayMusic");

function toggleMusic() {
    if (!audio) return;

    if (audio.paused) {
        audio.play();

        musicPlayer?.classList.add("playing");

        const status = document.querySelector(".play-status");
        if (status) status.innerText = "Now Playing";

        if (btnPlayMusic) {
            btnPlayMusic.innerText = "Pause Our Song";
        }

    } else {
        audio.pause();

        musicPlayer?.classList.remove("playing");

        const status = document.querySelector(".play-status");
        if (status) status.innerText = "Paused";

        if (btnPlayMusic) {
            btnPlayMusic.innerText = "Play Our Song";
        }
    }
}

musicPlayer?.addEventListener("click", toggleMusic);
btnPlayMusic?.addEventListener("click", toggleMusic);

// ===============================
// ✨ CURSOR EFFECT
// ===============================
const cursorGlow = document.querySelector(".cursor-glow");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {

    if (cursorDot) {
        gsap.to(cursorDot, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
    }

    if (cursorGlow) {
        gsap.to(cursorGlow, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    }

});

// ===============================
// 🚀 LOADER
// ===============================
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    gsap.to(loader, {
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        delay: 1,
        onComplete: () => {
            loader.style.display = "none";

            triggerHeroReveal();
        }
    });

});

// ===============================
// 🎬 HERO ANIMATION
// ===============================
function triggerHeroReveal() {

    gsap.from(".hero-tagline", {
        opacity: 0,
        y: 30,
        duration: 1
    });

    gsap.from(".hero-title", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 0.2
    });

    gsap.from(".hero-subtext", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.5
    });

    gsap.from(".hero-buttons", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.8
    });

}

// ===============================
// ❤️ LOVE COUNTER
// ===============================
function updateLoveCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;
}

updateLoveCounter();

setInterval(updateLoveCounter, 1000);

// ===============================
// 🌌 UNIVERSE BACKGROUND
// ===============================
const uniCanvas = document.getElementById("universeCanvas");

if (uniCanvas) {

    const uniCtx = uniCanvas.getContext("2d");

    let stars = [];

    function resizeUniverse() {
        uniCanvas.width = window.innerWidth;
        uniCanvas.height = window.innerHeight;
    }

    resizeUniverse();

    window.addEventListener("resize", resizeUniverse);

    class Star {

        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * uniCanvas.width;
            this.y = Math.random() * uniCanvas.height;

            this.radius = Math.random() * 1.5;

            this.speed = Math.random() * 0.5 + 0.2;

            this.opacity = Math.random();
        }

        update() {

            this.y += this.speed;

            if (this.y > uniCanvas.height) {
                this.y = 0;
                this.x = Math.random() * uniCanvas.width;
            }

        }

        draw() {

            uniCtx.beginPath();

            uniCtx.arc(
                this.x,
                this.y,
                this.radius,
                0,
                Math.PI * 2
            );

            uniCtx.fillStyle = `rgba(255,255,255,${this.opacity})`;

            uniCtx.fill();
        }

    }

    for (let i = 0; i < 150; i++) {
        stars.push(new Star());
    }

    function animateUniverse() {

        uniCtx.clearRect(
            0,
            0,
            uniCanvas.width,
            uniCanvas.height
        );

        stars.forEach((star) => {
            star.update();
            star.draw();
        });

        requestAnimationFrame(animateUniverse);
    }

    animateUniverse();
}

// ===============================
// 🌹 FLOWER EFFECT
// ===============================
const flowerCanvas = document.getElementById("flowerCanvas");

if (flowerCanvas) {

    const flowerCtx = flowerCanvas.getContext("2d");

    let petals = [];

    function resizeFlowerCanvas() {
        flowerCanvas.width = window.innerWidth;
        flowerCanvas.height = window.innerHeight;
    }

    resizeFlowerCanvas();

    window.addEventListener("resize", resizeFlowerCanvas);

    class Petal {

        constructor() {

            this.x = window.innerWidth / 2;
            this.y = window.innerHeight / 2;

            this.size = Math.random() * 10 + 5;

            this.speedX = (Math.random() - 0.5) * 10;
            this.speedY = (Math.random() - 0.5) * 10;

            this.opacity = 1;
        }

        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            this.opacity -= 0.01;
        }

        draw() {

            flowerCtx.beginPath();

            flowerCtx.fillStyle =
                `rgba(255, 80, 120, ${this.opacity})`;

            flowerCtx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            flowerCtx.fill();
        }

    }

    function createFlowerExplosion() {

        for (let i = 0; i < 120; i++) {
            petals.push(new Petal());
        }

    }

    const btnFlowers = document.getElementById("btnFlowers");

    btnFlowers?.addEventListener("click", () => {

        createFlowerExplosion();

        gsap.fromTo(
            "main",
            { scale: 0.98 },
            {
                scale: 1,
                duration: 0.5,
                ease: "elastic.out(1,0.3)"
            }
        );

    });

    function animatePetals() {

        flowerCtx.clearRect(
            0,
            0,
            flowerCanvas.width,
            flowerCanvas.height
        );

        petals = petals.filter((petal) => petal.opacity > 0);

        petals.forEach((petal) => {
            petal.update();
            petal.draw();
        });

        requestAnimationFrame(animatePetals);
    }

    animatePetals();
}

// ===============================
// 💌 MODAL
// ===============================
const modal = document.getElementById("messageModal");

const btnHeart = document.getElementById("btnHeart");

const closeModal = document.querySelector(".close-modal");

btnHeart?.addEventListener("click", () => {
    modal?.classList.add("active");
});

closeModal?.addEventListener("click", () => {
    modal?.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// ===============================
// 🌠 GSAP SCROLL EFFECT
// ===============================
if (typeof ScrollTrigger !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".glass-card, .timeline-item")
        .forEach((elem) => {

            gsap.from(elem, {

                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%"
                },

                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power2.out"

            });

        });

}