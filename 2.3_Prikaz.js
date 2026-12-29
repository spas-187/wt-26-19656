// Šalje GET zahtjev; po završetku poziva fnCallback(poruka greške, podaci)
function dohvati(putanja, fnCallback) {
    let ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4) {
            let podaci;
            try {
                podaci = JSON.parse(ajax.responseText);
            } catch (e) {
                fnCallback('Server nije dostupan ili je odgovor neispravan.', null);
                return;
            }
            if (ajax.status == 200) {
                fnCallback(null, podaci);
            } else {
                fnCallback(podaci.poruka, null);
            }
        }
    };
    ajax.open('GET', putanja, true);
    ajax.send();
}

function prikaziListu(greska, prijave) {
    let poruka = document.getElementById('porukaLista');
    if (greska !== null) {
        poruka.textContent = greska;
        return;
    }
    poruka.textContent = 'Broj prijava: ' + prijave.length;

    let tabela = document.getElementById('tabela');
    for (let i = 0; i < prijave.length; i++) {
        let red = tabela.insertRow(i);
        red.insertCell(0).textContent = prijave[i].id;
        red.insertCell(1).textContent = prijave[i].naziv;
    }
}

function prikaziPrijavu(greska, prijava) {
    let poruka = document.getElementById('porukaPrijava');
    if (greska !== null) {
        poruka.textContent = greska;
        return;
    }
    poruka.textContent = prijava.id + ' - ' + prijava.naziv;
}

document.getElementById('dugmeTrazi').addEventListener('click', function (ev) {
    let id = document.getElementById('idPrijave').value.trim();
    // Unos se provjerava prije nego što postane dio URL-a
    if (!/^[1-9]\d{0,8}$/.test(id)) {
        prikaziPrijavu('Unesite pozitivan cijeli broj.', null);
        return;
    }
    dohvati('/prijave/' + id, prikaziPrijavu);
}, false);

dohvati('/prijave', prikaziListu);