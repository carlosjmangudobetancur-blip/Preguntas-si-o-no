
// ======================================
// 1. CREAR CORAZONES ANIMADOS
// ======================================

const heartsContainer = document.getElementById("hearts");

const heartSymbols = ["❤️", "💕", "💗", "💖", "💘", "💞"];

function createHearts() {

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.classList.add("heart");

        heart.textContent =
            heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heart.style.setProperty(
            "--left",
            Math.random() * 100 + "%"
        );

        heart.style.setProperty(
            "--size",
            (15 + Math.random() * 30) + "px"
        );

        heart.style.setProperty(
            "--duration",
            (7 + Math.random() * 9) + "s"
        );

        heart.style.setProperty(
            "--delay",
            (-Math.random() * 15) + "s"
        );

        heartsContainer.appendChild(heart);
    }
}

createHearts();


// ======================================
// 2. BOTÓN NO: CAMBIAR DE POSICIÓN
// ======================================

const noButton = document.getElementById("noButton");
const buttonsArea = document.getElementById("buttonsArea");
const yesButton = document.getElementById("yesButton");

noButton.addEventListener("click", function () {

    const areaWidth = buttonsArea.clientWidth;
    const areaHeight = buttonsArea.clientHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = areaWidth - buttonWidth;
    const maxY = areaHeight - buttonHeight;

    const yesRect = yesButton.getBoundingClientRect();
    const areaRect = buttonsArea.getBoundingClientRect();

    let randomX;
    let randomY;

    let attempts = 0;

    // Buscamos una posición que no tape el botón SÍ.
    do {

        randomX = Math.random() * maxX;
        randomY = Math.random() * maxY;

        const candidate = {
            left: areaRect.left + randomX,
            right: areaRect.left + randomX + buttonWidth,
            top: areaRect.top + randomY,
            bottom: areaRect.top + randomY + buttonHeight
        };

        const overlaps =
            candidate.left < yesRect.right + 8 &&
            candidate.right > yesRect.left - 8 &&
            candidate.top < yesRect.bottom + 8 &&
            candidate.bottom > yesRect.top - 8;

        attempts++;

        if (!overlaps) break;

    } while (attempts < 100);

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

});


// ======================================
// 3. BOTÓN SÍ: CAMBIAR DE PANTALLA
// ======================================

const questionScreen = document.getElementById("questionScreen");
const celebrationScreen = document.getElementById("celebrationScreen");

const backgroundMusic = document.getElementById("backgroundMusic");

yesButton.addEventListener("click", async function () {

    // Ocultar la pregunta.
    questionScreen.classList.add("hidden");

    // Mostrar la celebración.
    celebrationScreen.classList.remove("hidden");

    // Reproducir la música.
    try {

        backgroundMusic.volume = 0.7;

        await backgroundMusic.play();

    } catch (error) {

        console.log("No se pudo reproducir la música:", error);

        alert(
            "¡La sorpresa está lista! Pero no se pudo reproducir la música. Comprueba que musica.mp3 esté en la carpeta principal."
        );

    }

});
