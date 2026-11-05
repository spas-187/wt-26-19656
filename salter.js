
const P1 = 10;
const P2 = 30;

function procijeniCekanjeZaVoditeljaSaltera(vrijednost, p1, p2) {
  if (vrijednost <= p1) return "Prihvatljivo";
  if (vrijednost <= p2) return "Za praćenje";
  return "Za hitnu intervenciju";
}


let unos = prompt("Unesite vrijeme čekanja u redu (u minutama, npr. 12.5):", "");

if (unos === null) {

  alert("Unos je otkazan.");
} else if (unos.trim() === "") {
  alert("Neispravan unos: polje je prazno.");
} else {
  let broj = Number(unos); 

  if (broj !== broj) {
    alert("Neispravan unos: '" + unos.trim() + "' nije broj. Za decimale koristite tačku.");
  } else if (broj === Infinity || broj === -Infinity) {
    alert("Neispravan unos: broj mora biti konačan.");
  } else if (broj < 0) {
    alert("Neispravan unos: vrijednost ne smije biti negativna.");
  } else {
    let kategorija = procijeniCekanjeZaVoditeljaSaltera(broj, P1, P2);
    alert("Čekanje: " + broj + " min. Kategorija: " + kategorija);
  }
}