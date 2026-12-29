const express = require('express');
const mysql = require('mysql');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Podatke prilagoditi lokalnoj bazi
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'zaliha'
});

// Pozitivan cijeli broj sa najviše 9 cifara (staje u tip INT)
const rePozitivanBroj = /^[1-9]\d{0,8}$/;

// Vraća broj, ili null ako vrijednost nije pozitivan cijeli broj
function procitajBroj(vrijednost) {
    let tekst = String(vrijednost).trim();
    if (rePozitivanBroj.test(tekst)) {
        return Number(tekst);
    }
    return null;
}

// Pregled trenutne količine odabranog artikla
app.get('/artikli/:id', function (req, res) {
    let id = procitajBroj(req.params.id);
    if (id === null) {
        res.status(400).json({ poruka: 'Identifikator mora biti pozitivan cijeli broj.' });
        return;
    }

    con.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [id], function (err, rows) {
        if (err) {
            res.status(500).json({ poruka: 'Greška pri čitanju iz baze podataka.' });
            return;
        }
        if (rows.length === 0) {
            res.status(404).json({ poruka: 'Artikal ne postoji.' });
            return;
        }
        res.json(rows[0]);
    });
});

// Izdavanje artikla
app.post('/izdaj', function (req, res) {
    let tijelo = req.body || {};
    let id = procitajBroj(tijelo.id);
    let kolicina = procitajBroj(tijelo.kolicina);

    if (id === null) {
        res.status(400).json({ poruka: 'Identifikator mora biti pozitivan cijeli broj.' });
        return;
    }
    if (kolicina === null) {
        res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj (najviše 999999999).' });
        return;
    }

    con.query('SELECT kolicina FROM artikli WHERE id = ?', [id], function (err, rows) {
        if (err) {
            res.status(500).json({ poruka: 'Greška pri čitanju iz baze podataka.' });
            return;
        }
        if (rows.length === 0) {
            res.status(404).json({ poruka: 'Artikal ne postoji.' });
            return;
        }
        if (rows[0].kolicina < kolicina) {
            res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
            return;
        }

        // Uslov "kolicina >= ?" ponovo provjerava stanje u trenutku upisa
        con.query(
            'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
            [kolicina, id, kolicina],
            function (err, result) {
                if (err) {
                    res.status(500).json({ poruka: 'Greška pri upisu u bazu podataka.' });
                    return;
                }
                // Drugi zahtjev je u međuvremenu umanjio zalihe
                if (result.affectedRows === 0) {
                    res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
                    return;
                }
                res.json({ poruka: 'Artikal je uspješno izdat.', id: id, izdato: kolicina });
            }
        );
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