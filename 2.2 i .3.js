
function napraviProfil() {
  let profil = { naziv: "Početni", brojIzmjena: 0 };

  return {
    pregled: function () {
      return {
        naziv: profil.naziv,
        brojIzmjena: profil.brojIzmjena
      };
    },
    postaviNaziv: function (n) {
      profil.naziv = n;
      profil.brojIzmjena = profil.brojIzmjena + 1;
    }
  };
}

const p = napraviProfil();

const pogled = p.pregled();
pogled.naziv = "Hakovano";
pogled.brojIzmjena = 999;
console.log(p.pregled()); 

p.postaviNaziv("Novi naziv");
console.log(p.pregled()); 