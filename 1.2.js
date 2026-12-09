const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Ljetovanje Neum', cijena: 450 },
    { id: 2, naziv: 'Vikend Jahorina', cijena: 220 },
    { id: 3, naziv: 'Izlet Kravice', cijena: 60 },
    { id: 4, naziv: 'City break Beč', cijena: 380 }
];

// ISPRAVKA: ruta za izvjestaj je registrovana PRIJE rute sa parametrom :id
app.get('/ponude/izvjestaj', function (req, res) {
    let ukupnaVrijednost = 0;
    for (let i = 0; i < ponude.length; i++) {
        ukupnaVrijednost += ponude[i].cijena;
    }
    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

app.get('/ponude/:id', function (req, res) {
    let id = Number(req.params.id);
    let ponuda = null;
    for (let i = 0; i < ponude.length; i++) {
        if (ponude[i].id === id) {
            ponuda = ponude[i];
            break;
        }
    }

    if (ponuda === null) {
        res.status(404).json({ message: 'Ponuda sa id ' + req.params.id + ' ne postoji.' });
        return;
    }
    res.json(ponuda);
});

app.listen(8080);