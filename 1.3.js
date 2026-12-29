// Cijeli string mora biti vrijeme u formatu HH:MM (00:00 - 23:59)
const reVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;

// Jedan ili više uzastopnih znakova koji nisu razmak, tj. jedna "riječ"
const reRijeci = /\S+/g;

function ispravnoVrijeme(tekst) {
    return reVrijeme.test(tekst);
}

function pronadjiVremena(tekst) {
    let vremena = [];
    let rijeci = tekst.match(reRijeci);

    // match vraća null ako nema nijednog podudaranja (prazan tekst)
    if (rijeci === null) {
        return vremena;
    }

    for (let rijec of rijeci) {
        if (ispravnoVrijeme(rijec)) {
            vremena.push(rijec);
        }
    }
    return vremena;
}

let dugmeProvjeri = document.getElementById("dugmeProvjeri");
dugmeProvjeri.addEventListener("click", function (ev) {
    let unos = document.getElementById("pocetak").value;
    let poruka = document.getElementById("porukaPocetak");

    if (ispravnoVrijeme(unos)) {
        poruka.textContent = "Vrijeme " + unos + " je ispravno.";
        poruka.style.color = "green";
    } else {
        poruka.textContent = "Neispravan unos. Potreban je format HH:MM, od 00:00 do 23:59.";
        poruka.style.color = "red";
    }
}, false);

let dugmePronadji = document.getElementById("dugmePronadji");
dugmePronadji.addEventListener("click", function (ev) {
    let tekst = document.getElementById("recenica").value;
    let poruka = document.getElementById("porukaRecenica");
    let tabela = document.getElementById("rezultati");
    let vremena = pronadjiVremena(tekst);

    // brisanje rezultata prethodne pretrage
    tabela.innerHTML = "";

    if (vremena.length === 0) {
        poruka.textContent = "Nema ispravnih vremenskih oznaka.";
        return;
    }

    poruka.textContent = "Broj pronađenih oznaka: " + vremena.length;
    for (let i = 0; i < vremena.length; i++) {
        let red = tabela.insertRow(i);
        let celija = red.insertCell(0);
        celija.textContent = vremena[i];
    }
}, false);