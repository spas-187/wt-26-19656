const regex = /^\d+_.{2,}$/;
const datum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;
function provjeriVrijednost(vrijednost) {
    return regex.test(vrijednost);
}
function provjeriDatum(datumVrijednost) {
    return datum.test(datumVrijednost);
}

console.log(provjeriVrijednost("123_ab"));
console.log(provjeriVrijednost("45_abc")); 

console.log(provjeriDatum("31-12-2023"));
console.log(provjeriDatum("38-12-2023"));
