function ucitaj(datoteka) {
    fetch(datoteka)
        .then(function (response) {
            return response.text();
        })
        .then(function (text) {
            document.getElementById("sadrzaj").innerHTML = text;
        })
        .catch(function (error) {
            document.getElementById("sadrzaj").innerHTML = "Greška pri učitavanju stranice.";
        });

    return false; // link se ne izvršava, pa nema reload-a
}

window.onload = function () {
    ucitaj("stranica1.html");
};
