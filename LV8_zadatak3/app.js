const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.json());
app.use(session({
    secret: 'neka tajna sifra',
    resave: true,
    saveUninitialized: true
}));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Stranica sa formom
app.get('/', function (req, res) {
    res.render('nacrt');
});

// Vraća nacrt iz sesije trenutnog korisnika
app.get('/nacrt', function (req, res) {
    if (!req.session.nacrt) {
        return res.json({
            postoji: false,
            poruka: 'Nema sačuvanih podataka.'
        });
    }
    res.json({
        postoji: true,
        nacrt: req.session.nacrt
    });
});

// Provjerava i sprema nacrt u sesiju
app.post('/nacrt', function (req, res) {
    const tijelo = req.body || {};
    const naslov = tijelo.naslov;
    const opis = tijelo.opis;
    const kategorija = tijelo.kategorija;

    if (kategorija !== 'sport' &&
        kategorija !== 'kultura' &&
        kategorija !== 'edukacija') {
        return res.status(400).json({
            poruka: 'Odaberite ispravnu kategoriju.'
        });
    }

    if (typeof naslov !== 'string' || typeof opis !== 'string') {
        return res.status(400).json({
            poruka: 'Naslov i opis moraju biti tekst.'
        });
    }

    req.session.nacrt = {
        naslov: naslov,
        opis: opis,
        kategorija: kategorija
    };

    res.json({ poruka: 'Nacrt je uspješno sačuvan.' });
});

// Briše samo nacrt iz sesije trenutnog korisnika
app.post('/nacrt/obrisi', function (req, res) {
    delete req.session.nacrt;
    res.json({ poruka: 'Nacrt je obrisan.' });
});

app.listen(3000);