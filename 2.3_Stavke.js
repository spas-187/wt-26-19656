const express = require('express');
const mysql = require('mysql');

const app = express();

// Podatke prilagoditi lokalnoj bazi
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'skladiste'
});

// Vraća objekat kategorije sa datim nazivom, ili null ako je nema u nizu
function pronadjiKategoriju(kategorije, naziv) {
    for (let kategorija of kategorije) {
        if (kategorija.naziv === naziv) {
            return kategorija;
        }
    }
    return null;
}

// Grupiše stavke po kategorijama i računa zbirne vrijednosti
function napraviPregled(stavke) {
    let kategorije = [];
    let ukupnaKolicina = 0;

    for (let stavka of stavke) {
        let kategorija = pronadjiKategoriju(kategorije, stavka.kategorija);
        if (kategorija === null) {
            kategorija = { naziv: stavka.kategorija, brojStavki: 0, zbirKolicina: 0 };
            kategorije.push(kategorija);
        }
        kategorija.brojStavki++;
        kategorija.zbirKolicina += stavka.kolicina;
        ukupnaKolicina += stavka.kolicina;
    }

    return {
        kategorije: kategorije,
        ukupanBrojStavki: stavke.length,
        ukupnaKolicina: ukupnaKolicina
    };
}

app.get('/pregled', function (req, res) {
    con.query('SELECT kategorija, kolicina FROM stavka', function (err, rows) {
        if (err) {
            console.log('SQL greška: ' + err.message);
            res.status(500).json({ poruka: 'Greška pri čitanju evidencije iz baze podataka.' });
            return;
        }
        if (rows.length === 0) {
            res.json({ poruka: 'Evidencija je prazna, nema nijedne stavke.' });
            return;
        }
        res.json(napraviPregled(rows));
    });
});

con.connect(function (err) {
    if (err) {
        console.log('Greška pri povezivanju sa bazom: ' + err.message);
        return;
    }
    app.listen(8080);
    console.log('Server radi na http://localhost:8080/pregled');
});