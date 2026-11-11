const UKUPNO = 5;

function nazivStavke(i) {
  if (i == 1) return "Otići na predavnje";
  if (i == 2) return "Spremiti se za tutorijal";
  if (i == 3) return "Uraditi LV";
  if (i == 4) return "Završiti zadaću";
  return "Spremiti ispit ";
}

function prikaziNezavrseno(i) {
  document.getElementById("tekst" + i).innerHTML = nazivStavke(i);
  document.getElementById("dugme" + i).value = "Završi";
}

function prikaziZavrseno(i) {
  document.getElementById("tekst" + i).innerHTML =
    '<span class="zavrseno">' + nazivStavke(i) + " (završeno)</span>";
  document.getElementById("dugme" + i).value = "Vrati";
}

function osvjeziSazetak() {
  let zavrseno = 0;
  for (let i = 1; i <= UKUPNO; i++) {
    if (document.getElementById("dugme" + i).value === "Vrati") {
      zavrseno++;
    }
  }
  if (zavrseno==UKUPNO){
    document.getElementById("sazetak").innerHTML =
      `Završene sve stavke (${zavrseno} / ${UKUPNO})`;
  }
  else {
    document.getElementById("sazetak").innerHTML =
      `Završeno: ${zavrseno} od ${UKUPNO}`;
  }
}

function promijeni(i) {
  if (document.getElementById("dugme" + i).value === "Vrati") {
    prikaziNezavrseno(i);
  } else {
    prikaziZavrseno(i);
  }
  osvjeziSazetak();
}

function postaviDogadjaje(i) {
  document.getElementById("tekst" + i).addEventListener("click", function (ev) {
    promijeni(i);
  }, false);
  document.getElementById("dugme" + i).addEventListener("click", function (ev) {
    promijeni(i);
  }, false);
}

for (let i = 1; i <= UKUPNO; i++) {
  postaviDogadjaje(i);
}

document.getElementById("reset").addEventListener("click", function (ev) {
  for (let i = 1; i <= UKUPNO; i++) {
    prikaziNezavrseno(i);
  }
  osvjeziSazetak();
}, false);