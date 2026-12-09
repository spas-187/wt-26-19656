const http = require('http');
const fs = require('fs');
const url = require('url');

const PODRAZUMIJEVANI_FORMAT = 'json';

http.createServer(function (req, res) {
 
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Dozvoljena je samo GET metoda.');
    return;
  }

  // Razdvajamo putanju od query dijela, a parametre čitamo preko url modula
  let dijelovi = req.url.split('?');
  let putanja = dijelovi[0];
  let parametri = new url.URLSearchParams(dijelovi[1] || '');

  if (putanja !== '/sazetak') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nepoznata putanja.');
    return;
  }

  // get vraća null kada parametar nedostaje
  let format = parametri.get('format');
  if (format === null) {
    format = PODRAZUMIJEVANI_FORMAT;
  }

  if (format !== 'json' && format !== 'xml') {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      greska: 'Nepodrzan format: ' + format + '. Podrzani formati su: json, xml.'
    }));
    return;
  }

  fs.readFile('podaci.csv', function (err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Citanje podataka nije uspjelo.');
      return;
    }

    let linije = data.toString('utf-8').split(/\r?\n/);
    let brojZapisa = 0;
    let ukupnoSati = 0;
    let ukupnoZavrsenih = 0;

    // i = 1 preskače zaglavlje; prazne linije (npr. na kraju datoteke) preskačemo
    for (let i = 1; i < linije.length; i++) {
      if (linije[i].trim() === '') continue;
      let polja = linije[i].split(',');
      brojZapisa++;
      ukupnoSati += Number(polja[1]);
      ukupnoZavrsenih += Number(polja[2]);
    }

    let sazetak = {
      broj_zapisa: brojZapisa,
      ukupno_sati: ukupnoSati,
      ukupno_zavrsenih_jedinica: ukupnoZavrsenih
    };

    if (format === 'json') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(sazetak));
    } else {
      let xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<sazetak>\n' +
        '  <broj_zapisa>' + sazetak.broj_zapisa + '</broj_zapisa>\n' +
        '  <ukupno_sati>' + sazetak.ukupno_sati + '</ukupno_sati>\n' +
        '  <ukupno_zavrsenih_jedinica>' + sazetak.ukupno_zavrsenih_jedinica +
        '</ukupno_zavrsenih_jedinica>\n' +
        '</sazetak>';
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
      res.end(xml);
    }
  });
}).listen(8080);