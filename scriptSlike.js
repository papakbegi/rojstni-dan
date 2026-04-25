let slike = document.querySelectorAll(".slika");
let fullscreen = document.getElementById("fullscreen");
let fullscreenImg = document.getElementById("fullscreen-img");
let zapri = document.getElementById("zapri");


slike.forEach(slika => {
    slika.addEventListener("click", () => {
        fullscreen.style.display = "flex";
        fullscreenImg.src = slika.src;
    });
});


zapri.addEventListener("click", () => {
    fullscreen.style.display = "none";
});


fullscreen.addEventListener("click", (e) => {
    if (e.target === fullscreen) {
        fullscreen.style.display = "none";
    }
});




function pravilnaBeseda(st, ena, dva, triStiri, ostalo) {
    if (st === 1) return ena;
    if (st === 2) return dva;
    if (st === 3 || st === 4) return triStiri;
    return ostalo;
}

function updateFlip(id, novaVrednost) {
    let el = document.getElementById(id);
    let parent = el.parentElement;

    if (el.innerText != novaVrednost) {
        parent.classList.add("flip");

        setTimeout(() => {
            el.innerText = novaVrednost;
            parent.classList.remove("flip");
        }, 200);
    }
}

function posodobiCas() {

    let zacetek = new Date("2024-11-02T00:00:00");
    let zdaj = new Date();

    let razlika = zdaj - zacetek;

    let sekunde = Math.floor(razlika / 1000) % 60;
    let minute = Math.floor(razlika / (1000 * 60)) % 60;
    let ure = Math.floor(razlika / (1000 * 60 * 60)) % 24;
    let dnevi = Math.floor(razlika / (1000 * 60 * 60 * 24));

    updateFlip("dni", dnevi);
    updateFlip("ure", ure);
    updateFlip("minute", minute);
    updateFlip("sekunde", sekunde);

    let leta = zdaj.getFullYear() - zacetek.getFullYear();
    let meseci = zdaj.getMonth() - zacetek.getMonth();

    if (meseci < 0) {
        leta--;
        meseci += 12;
    }

    let letoBeseda = pravilnaBeseda(leta, "leto", "leti", "leta", "let");
    let mesecBeseda = pravilnaBeseda(meseci, "mesec", "meseca", "mesece", "mesecev");

    document.getElementById("manjsi").innerText =
        `${leta} ${letoBeseda} in ${meseci} ${mesecBeseda} 💖`;
}

setInterval(posodobiCas, 1000);
posodobiCas();