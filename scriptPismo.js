function pravilnaBeseda(st, ena, dva, triStiri, ostalo) {
    if (st === 1) return ena;
    if (st === 2) return dva;
    if (st === 3 || st === 4) return triStiri;
    return ostalo;
}

document.addEventListener("DOMContentLoaded", function () {

    let zacetek = new Date("2024-11-02");
    let zdaj = new Date();

    let razlika = zdaj - zacetek;
    let dni = Math.floor(razlika / (1000 * 60 * 60 * 24));

    let pismo = document.getElementById("pismo");

    let cursor = document.createElement("span");
    cursor.classList.add("cursor");
    pismo.appendChild(cursor);

    let besedilo = `Draga Lina

Hvala ti, ker si vedno tako prijazna, razumevajoča in polna ljubezni. Najrajraje te imam na celem svetu.
Vsak dan s tabo je nekaj posebnega. Pri tebi se počutim varno, ljubljeno in srečno. Daješ mi moč in pogum, da se soočim z vsemi izzivi, ki jih prinaša življenje.

Hvala ti, da si vedno tukaj zame, da me podpiraš in me ljubiš takšnega, kot sem. Tvoja ljubezen mi pomeni vse na svetu in ne morem si predstavljati življenja brez tebe.

Res sem najbolj srečen, da te imam v svojem življenju.

Odkar se poznava mi vsak dan daš motivacijo, da postanem boljši človek. Vem da znam biti trmast ampak vseeno potrpiš z mano in me vedno razumeš in me usmeriš v pravo smer

Želim ti tudi povedati, da opazim vsako malenkost, ki jo narediš zame.
Všeč mi je kako me poslušaš in kako se smejiš. Vsak tvoj nasmeh mi polepša dan.  

Polepšala si mi že ${dni} ${pravilnaBeseda(dni, "dan", "dneva", "dneve", "dni")} in upam, da boš še naprej del mojega življenja.

Hvala ti, ker si moja punca, moja ljubezen in najboljša prijateljica.
Najrajraje te imam na celem svetu.
Ljubim te biljor.`;

    let i = 0;
    let zeZagnano = false;

    function typeWriter() {
        if (i < besedilo.length) {
            cursor.insertAdjacentText("beforebegin", besedilo.charAt(i));
            i++;
            setTimeout(typeWriter, Math.random() * 80 + 40);
        }
    }

    let observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !zeZagnano) {
                zeZagnano = true;
                typeWriter();
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(pismo);

});