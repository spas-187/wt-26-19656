function osvjeziZbir() {
  let redovi = document.getElementById("stavke").rows;
  let zbir = 0;
  for (let i = 0; i < redovi.length; i++) {
    zbir += Number(redovi[i].cells[1].textContent);
  }
  document.getElementById("zbir-naziv").textContent =
    "Ukupno (broj stavki: " + redovi.length + ")";
  document.getElementById("zbir-iznos").textContent = zbir.toFixed(2);
}
function dodajProsjek() {
  let redovi = document.getElementById("stavke").rows;
  let zbir = 0;
  for (let i = 0; i < redovi.length; i++) {
    zbir += Number(redovi[i].cells[1].textContent);
  }
  let prosjek = zbir / redovi.length;
  document.getElementById("prosjek").textContent = prosjek.toFixed(2);
}
function dodajNajvisi() {
  let redovi = document.getElementById("stavke").rows;
  let najvisi = Number.NEGATIVE_INFINITY;
  for (let i = 0; i < redovi.length; i++) {
    let iznos = Number(redovi[i].cells[1].textContent);
    if (iznos > najvisi) {
      najvisi = iznos;
    }
  }
  document.getElementById("najvisi").textContent = najvisi.toFixed(2);
}

function dodajStavku() {
  let naziv = document.getElementById("naziv").value.trim();
  let tekstIznosa = document.getElementById("iznos").value.trim();
  let greska = document.getElementById("greska");

  if (naziv === "") {
    greska.textContent = "Naziv ne smije biti prazan.";
    return;
  }
  if (tekstIznosa === "") {
    greska.textContent = "Iznos ne smije biti prazan.";
    return;
  }
  let iznos = Number(tekstIznosa);
  if (!isFinite(iznos)) {
    greska.textContent = "Iznos mora biti broj (decimalni separator je tačka).";
    return;
  }
  if (iznos < 0) {
    greska.textContent = "Iznos ne smije biti negativan.";
    return;
  }

  greska.textContent = "";

  let red = document.getElementById("stavke").insertRow(-1);
  red.insertCell(0).textContent = naziv;
  red.insertCell(1).textContent = iznos;

  osvjeziZbir();
  dodajProsjek();

  document.getElementById("naziv").value = "";
  document.getElementById("iznos").value = "";
}

document.getElementById("dodaj").addEventListener("click", function (ev) {
  dodajStavku();
}, false);

osvjeziZbir();
dodajProsjek();
dodajNajvisi();
