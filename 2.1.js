
function napraviProfil() {
  let profil = { naziv: "Početni" };
  return {
    pregled: function () { return profil; },
    postaviNaziv: function (n) { profil.naziv = n; }
  };
}

const p = napraviProfil();
const kopija = p.pregled();
kopija.naziv = "Hakovano";

console.log(p.pregled().naziv); 
