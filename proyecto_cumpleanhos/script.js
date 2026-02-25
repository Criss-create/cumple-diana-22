let pages = document.querySelectorAll(".page");
let current = 0;

function nextPage() {

    // Oculta página actual
    pages[current].classList.remove("active");

    // Pausar video si existe en la página actual
    const oldVideo = pages[current].querySelector("video");
    if (oldVideo) {
        oldVideo.pause();
        oldVideo.currentTime = 0;
    }

    current++;

    if (current >= pages.length) current = pages.length - 1;

    pages[current].classList.add("active");

    // Reproducir video si existe en la nueva página
    const newVideo = pages[current].querySelector("video");
    if (newVideo) {
        mainMusic.volume = 0.04; // baja cuando hay video
        newVideo.play();

        newVideo.onended = function () {
        mainMusic.volume = 0.05; // vuelve a normal
        };
    } else {
        mainMusic.volume = 0.05; // si no hay video
    }
}

const mainMusic = document.getElementById("mainMusic");

function startMusic() {
    if (mainMusic && mainMusic.paused) {
        mainMusic.volume = 0;
        mainMusic.play().then(() => {
            fadeInMusic();
        }).catch(err => {
            console.log("Autoplay bloqueado:", err);
        });
    }
}

function fadeInMusic() {
    let volume = 0;
    const targetVolume = 0.05; // volumen máximo suave

    const interval = setInterval(() => {
        if (volume < targetVolume) {
            volume += 0.01;
            mainMusic.volume = volume;
        } else {
            clearInterval(interval);
        }
    }, 200);
}

// Se activa en el primer click real del usuario
document.addEventListener("click", startMusic, { once: true });

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

const yesBtn = document.getElementById("yesBtn");
const finalMessage = document.getElementById("finalMessage");

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        finalMessage.classList.add("show");
    });
}

const petalsContainer = document.querySelector(".petals-container");

function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 5 + Math.random() * 5 + "s";
    petal.style.opacity = Math.random();

    petal.style.backgroundImage = "url('images/petalo.png')";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}

setInterval(createPetal, 500);