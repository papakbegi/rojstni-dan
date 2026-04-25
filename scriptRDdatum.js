document.addEventListener("DOMContentLoaded", function () {

    function izracunajStarost() {
        let datumRojstva = new Date("2006-04-25");
        let danes = new Date();

        let starost = danes.getFullYear() - datumRojstva.getFullYear();

        let mesec = danes.getMonth() - datumRojstva.getMonth();

        if (mesec < 0 || (mesec === 0 && danes.getDate() < datumRojstva.getDate())) {
            starost--;
        }

        return starost;
    }

    let starost = izracunajStarost();

    let naslov = document.getElementById("naslov-rojstni-dan");

    if (naslov) {
        naslov.innerText = `Vse najboljše za tvoj ${starost} rojstni dan!`;
    } else {
        console.log("Element ni najden!");
    }

});