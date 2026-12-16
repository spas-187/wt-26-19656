let brojZavrsenih = 0;

function osvjezi() {
    brojZavrsenih = 0;
    document.getElementById("dugme").disabled = true;

    dohvati("/sale", "sale");
    dohvati("/oprema", "oprema");
}

function dohvati(ruta, resurs) {
    let podaci = document.getElementById(resurs + "-podaci");
    let status = document.getElementById(resurs + "-status");

    podaci.innerHTML = "-";
    status.innerHTML = "Učitavanje...";

    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4) {
            if (ajax.status == 200) {
                try {
                    let odgovor = JSON.parse(ajax.responseText);
                    podaci.innerHTML = odgovor.naziv + ": " + odgovor.vrijednost;
                    status.innerHTML = "Uspješno učitano";
                } catch (e) {
                    status.innerHTML = "Greška: neispravan odgovor servera";
                }
            } else {
                status.innerHTML = "Greška pri dohvatanju";
            }
            zavrsenZahtjev();
        }
    };

    ajax.open("GET", ruta, true);
    ajax.send();
}

function zavrsenZahtjev() {
    brojZavrsenih++;
    if (brojZavrsenih == 2) {
        document.getElementById("dugme").disabled = false;
    }
}
