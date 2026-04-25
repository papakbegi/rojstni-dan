function preveriGeslo() {
    let vnos = document.getElementById("geslo").value;

    if (vnos === "Ljubezen") {
        window.location.href = "rojstnidan.html";
    } else {
        document.getElementById("napaka").innerText = "Napačno geslo! Poskusi znova.";
    }
}

// ENTER tipka
document.getElementById("geslo").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        preveriGeslo();
    }
});