// Grupe: $1 uvlačenje, $2 inicijalizacija, $3 uslov, $4 korak, $5 tijelo petlje
const reFor = /([ \t]*)for\s*\(\s*([^;]*);\s*([^;]*);\s*([^;{]*)\)\s*\{([^{}]*(\{[^{}]*\}[^{}]*)*)\}/g;

function forUWhile(kod) {
    return kod.replace(reFor, "$1$2;\n$1while ($3) {$5    $4;\n$1}");
}

let dugme = document.getElementById("dugmeZamijeni");
dugme.addEventListener("click", function (ev) {
    let kod = document.getElementById("ulaz").value;
    let poruka = document.getElementById("poruka");
    let petlje = kod.match(reFor);

    document.getElementById("izlaz").value = forUWhile(kod);

    // match vraća null ako nema nijednog podudaranja
    if (petlje === null) {
        poruka.textContent = "Nije pronađena nijedna for petlja za zamjenu.";
    } else {
        poruka.textContent = "Broj zamijenjenih petlji: " + petlje.length;
    }
}, false);