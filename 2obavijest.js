function prikaziPregled() {
  let naslov = document.getElementById("naslov").value;
  let tekst = document.getElementById("tekst").value;
  let kategorija = document.querySelector('#forma input[type="radio"]:checked').value;
  let greska = document.getElementById("greska");

  if (naslov.trim() === "" || tekst.trim() === "") {
    greska.textContent = "Naslov i tekst obavijesti moraju biti popunjeni.";
    return;
  }
  greska.textContent = "";

  document.getElementById("pregled-naslov").textContent = naslov;
  document.getElementById("pregled-tekst").textContent = tekst;
  document.getElementById("pregled-kategorija").textContent = "Kategorija: " + kategorija;

  let okvir = document.getElementById("pregled");
  if (kategorija === "Hitno") {
    okvir.style.backgroundColor = "#ffe0e0";
    okvir.style.borderColor = "#b00020";
    document.getElementById("pregled-naslov").style.color = "#b00020";
  } else {
    okvir.style.backgroundColor = "#e0f0ff";
    okvir.style.borderColor = "#1565c0";
    document.getElementById("pregled-naslov").style.color = "#1565c0";
  }
}

function vratiFormu() {
  document.getElementById("naslov").value = "";
  document.getElementById("tekst").value = "";
  document.getElementById("kat-hitno").checked = true;
  document.getElementById("greska").textContent = "";
}

document.getElementById("pregled-dugme").addEventListener("click", function (ev) {
  prikaziPregled();
}, false);

document.getElementById("reset-dugme").addEventListener("click", function (ev) {
  vratiFormu();
}, false);