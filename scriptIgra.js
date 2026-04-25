let igra = document.getElementById("igra");
let kosara = document.getElementById("kosara");

let startBtn = document.getElementById("startBtn");

let tocke = 0;
let cas = 20;

let tockeEl = document.getElementById("tocke");
let casEl = document.getElementById("cas");
let konecEl = document.getElementById("konec");

let spawnInterval;
let timerInterval;

let igraAktivna = false; // 🔥 pomembno

// premikanje košare
document.addEventListener("mousemove", (e) => {
    kosara.style.left = e.clientX + "px";
});

document.addEventListener("touchmove", (e) => {
    kosara.style.left = e.touches[0].clientX + "px";
});

// ustvarjanje srčkov
function ustvariSrcek() {

    if (!igraAktivna) return;

    let srcek = document.createElement("div");
    srcek.classList.add("srcek");
    srcek.innerText = "❤️";

    srcek.style.left = Math.random() * window.innerWidth + "px";

    igra.appendChild(srcek);

    let padec = setInterval(() => {

        // 🛑 če igra ni več aktivna → odstrani srček
        if (!igraAktivna) {
            srcek.remove();
            clearInterval(padec);
            return;
        }

        let top = srcek.offsetTop;
        srcek.style.top = top + 5 + "px";

        let kosaraRect = kosara.getBoundingClientRect();
        let srcekRect = srcek.getBoundingClientRect();

        // 🎯 collision
        if (
            srcekRect.bottom >= kosaraRect.top &&
            srcekRect.left < kosaraRect.right &&
            srcekRect.right > kosaraRect.left
        ) {
            tocke++;
            tockeEl.innerText = tocke;
            srcek.remove();
            clearInterval(padec);
        }

        // če pade dol
        if (top > window.innerHeight) {
            srcek.remove();
            clearInterval(padec);
        }

    }, 20);
}

// START IGRE
startBtn.addEventListener("click", () => {

    // reset
    tocke = 0;
    cas = 20;
    igraAktivna = true;

    tockeEl.innerText = tocke;
    casEl.innerText = cas;
    konecEl.innerText = "";

    startBtn.style.display = "none";

    // odstrani stare srčke (če obstajajo)
    document.querySelectorAll(".srcek").forEach(s => s.remove());

    spawnInterval = setInterval(ustvariSrcek, 500);

    timerInterval = setInterval(() => {
        cas--;
        casEl.innerText = cas;

        if (cas <= 0) {

            igraAktivna = false;

            clearInterval(timerInterval);
            clearInterval(spawnInterval);

            
            document.querySelectorAll(".srcek").forEach(s => s.remove());

            konecEl.innerText = "Konec igre. Ujela si " + tocke + " srčkov!";

            startBtn.style.display = "inline-block";
        }

    }, 1000);
});