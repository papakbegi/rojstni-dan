let canvas = document.getElementById("konfeti");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let barve = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#b5179e"];

let konfeti = [];

for (let i = 0; i < 400; i++) {
    konfeti.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 8 + 4,
        h: Math.random() * 4 + 2,
        d: Math.random() * 3 + 1,
        rot: Math.random() * 360,
        barva: barve[Math.floor(Math.random() * barve.length)]
    });
}

let alpha = 1;
let fadeOut = false;

// 🎬 ANIMACIJA
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    konfeti.forEach(k => {
        ctx.save();
        ctx.globalAlpha = alpha;

        ctx.translate(k.x, k.y);
        ctx.rotate(k.rot);

        ctx.fillStyle = k.barva;
        ctx.fillRect(-k.w / 2, -k.h / 2, k.w, k.h);

        ctx.restore();

        k.y += k.d;
        k.rot += 0.02;
    });

    // fade logika
    if (fadeOut) {
        alpha -= 0.01;

        if (alpha <= 0) {
            alpha = 0;
        }
    }

    requestAnimationFrame(draw);
}

draw();

// ⏱️ START FADE PO 8 SEKUNDAH
setTimeout(() => {
    fadeOut = true;

    setTimeout(() => {
        canvas.style.display = "none";
    }, 2000);

}, 8000);