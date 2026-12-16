const express = require('express');
const app = express();

app.use(express.static(__dirname + "/public"));

app.get('/sale', function (req, res) {
    // namjerno kašnjenje od 3 sekunde, da se vidi nezavisnost zahtjeva
    setTimeout(function () {
        res.json({
            naziv: "Slobodna mjesta u sali",
            vrijednost: Math.floor(Math.random() * 50)
        });
    }, 3000);
});

app.get('/oprema', function (req, res) {
    // kašnjenje od 1 sekunde
    setTimeout(function () {
        res.json({
            naziv: "Dostupni laptopi",
            vrijednost: Math.floor(Math.random() * 20)
        });
    }, 1000);
});

app.listen(8080);
