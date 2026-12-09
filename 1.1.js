const express = require('express');
const fs=require('fs');

const app = express();
app.use(express.urlencoded({extended: true}));

app.get('/unos', function (req, res){
    res.sendFile(__dirname + '/1.1.html');
});

app.post ('/', function (req, res) {
    let tijelo = req.body;
let novaLinija = tijelo.ime + ',' +
        tijelo.prezime + ',' +
        tijelo.adresa + ',' +
        tijelo.broj_telefona;
    fs.appendFile('imenik.txt', novaLinija + '\r\n', function (err){
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }
        fs.readFile('imenik.txt', 'utf8', function (err, data) {
            if (err) {
                res.status(500).send('Čitanje nije uspjelo.');
                return;
            }
            let redovi = data.trim().split('\r\n');
            let tabela = '<table border="1"><tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>';
              for (let i = 0; i < redovi.length; i++) {
                if (redovi[i] === '') continue; // preskoci prazan red na kraju datoteke
                let kolone = redovi[i].split(',');
                tabela += '<tr>' +
                    '<td>' + kolone[0] + '</td>' +
                    '<td>' + kolone[1] + '</td>' +
                    '<td>' + kolone[2] + '</td>' +
                    '<td>' + kolone[3] + '</td>' +
                    '</tr>';
            }
            tabela += '</table>';
            res.send(tabela);
        } );

    } );
    
});
app.listen(8080);
