const http = require('http');
const fs = require('fs');
const url = require('url');

function xmlOdgovor(res, status, tijelo) {
  res.writeHead(status, { 'Content-Type': 'application/xml; charset=utf-8' });
  res.end('<?xml version="1.0" encoding="UTF-8"?>\n' + tijelo);
}

function greska(res, status, poruka) {
  xmlOdgovor(res, status, '<greska>' + poruka + '</greska>');
}

http.createServer(function (req, res) {
  if (req.url !== '/provjera') {
    greska(res, 404, 'Nepoznata putanja.');
    return;
  }

  if (req.method !== 'POST') {
    res.writeHead(405, { Allow: 'POST', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Dozvoljena je samo POST metoda.');
    return;
  }

  let tijeloZahtjeva = '';
  req.setEncoding('utf8');
  req.on('data', function (data) {
    tijeloZahtjeva += data;
  });

  req.on('end', function () {
    let parametri = new url.URLSearchParams(tijeloZahtjeva);
    let sifra = parametri.get('sifra');
    let kolicinaTekst = parametri.get('kolicina');

    if (sifra === null || sifra.trim() === '') {
      greska(res, 400, 'Polje sifra je obavezno.');
      return;
    }
    sifra = sifra.trim();

    if (kolicinaTekst === null || kolicinaTekst.trim() === '') {
      greska(res, 400, 'Polje kolicina je obavezno.');
      return;
    }
    let kolicina = Number(kolicinaTekst);
    if (!(kolicina > 0 && kolicina < Infinity && Math.trunc(kolicina) === kolicina)) {
      greska(res, 400, 'Kolicina mora biti pozitivan cijeli broj.');
      return;
    }

    fs.readFile('katalog.csv', function (err, data) {
      if (err) {
        greska(res, 500, 'Citanje kataloga nije uspjelo.');
        return;
      }

      let linije = data.toString('utf-8').split(/\r?\n/);
      let dostupno = null;
      for (let i = 1; i < linije.length; i++) {
        if (linije[i].trim() === '') continue;
        let polja = linije[i].split(',');
        if (polja[0].trim() === sifra) {
          dostupno = Number(polja[2]);
          break;
        }
      }

      if (dostupno === null) {
        greska(res, 404, 'Artikl s trazenom sifrom nije pronadjen.');
        return;
      }

      let mozeSe = kolicina <= dostupno ? 'da' : 'ne';
      xmlOdgovor(res, 200,
        '<provjera>\n' +
        '  <sifra>' + sifra + '</sifra>\n' +
        '  <trazena_kolicina>' + kolicina + '</trazena_kolicina>\n' +
        '  <dostupna_kolicina>' + dostupno + '</dostupna_kolicina>\n' +
        '  <moze_se_izdati>' + mozeSe + '</moze_se_izdati>\n' +
        '</provjera>');
    });
  });
}).listen(8080);