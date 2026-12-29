// POČETNA IMPLEMENTACIJA (SELECT *) - služi samo za poređenje.
// Stranica ne prikazuje kontakt i internaNapomena, ali ih server ipak šalje.

const express = require('express');
const mysql = require('mysql');

const app = express();


const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'evidencija'
});

// Pozitivan cijeli broj sa najviše 9 cifara (staje u tip INT)
const reId = /^[1-9]\d{0,8}$/;

// HTML stranica i njena skripta
app.get('/', function (req, res) {
    res.sendFile(__dirname + '/prijave.html');
});

app.get('/prikaz.js', function (req, res) {
    res.sendFile(__dirname + '/prikaz.js');
});

// Lista prijava - vraća SVE kolone, i one koje nisu javne
app.get('/prijave', function (req, res) {
    con.query('SELECT * FROM prijave', function (err, rows) {
        if (err) {
            res.status(500).json({ poruka: 'Greška pri čitanju iz baze podataka.' });
            return;
        }
        res.json(rows);
    });
});

// Pojedinačna prijava - vraća SVE kolone, i one koje nisu javne
app.get('/prijave/:id', function (req, res) {
    if (!reId.test(req.params.id)) {
        res.status(400).json({ poruka: 'Identifikator mora biti pozitivan cijeli broj.' });
        return;
    }

    con.query('SELECT * FROM prijave WHERE id = ?', [req.params.id], function (err, rows) {
        if (err) {
            res.status(500).json({ poruka: 'Greška pri čitanju iz baze podataka.' });
            return;
        }
        if (rows.length === 0) {
            res.status(404).json({ poruka: 'Prijava ne postoji.' });
            return;
        }
        res.json(rows[0]);
    });
});

con.connect(function (err) {
    if (err) {
        console.log('Greška pri povezivanju sa bazom: ' + err.message);
        return;
    }
    app.listen(8080);
    console.log('Server radi na http://localhost:8080');
});