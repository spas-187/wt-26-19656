let naslov, opis, kategorija, poruka, sacuvajDugme, obrisiDugme;

window.onload = function () {
    naslov = document.getElementById('naslov');
    opis = document.getElementById('opis');
    kategorija = document.getElementById('kategorija');
    poruka = document.getElementById('poruka');
    sacuvajDugme = document.getElementById('sacuvaj');
    obrisiDugme = document.getElementById('obrisi');

    sacuvajDugme.addEventListener('click', sacuvajNacrt);
    obrisiDugme.addEventListener('click', obrisiNacrt);

    ucitajNacrt();
};

// Zajednička funkcija za sve AJAX zahtjeve
function posaljiZahtjev(metoda, url, podaci, fnCallback) {
    let ajax = new XMLHttpRequest();
    omoguciDugmad(false);

    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4) {
            omoguciDugmad(true);
            try {
                const odgovor = JSON.parse(ajax.responseText);
                if (ajax.status == 200) {
                    fnCallback(odgovor);
                } else {
                    poruka.textContent = 'Greška: ' + odgovor.poruka;
                }
            } catch (e) {
                poruka.textContent = 'Greška pri komunikaciji sa serverom.';
            }
        }
    };

    ajax.open(metoda, url, true);
    if (podaci === null) {
        ajax.send();
    } else {
        ajax.setRequestHeader('Content-Type', 'application/json');
        ajax.send(JSON.stringify(podaci));
    }
}

function omoguciDugmad(omoguceno) {
    sacuvajDugme.disabled = !omoguceno;
    obrisiDugme.disabled = !omoguceno;
}

function ucitajNacrt() {
    posaljiZahtjev('GET', '/nacrt', null, function (odgovor) {
        if (odgovor.postoji) {
            naslov.value = odgovor.nacrt.naslov;
            opis.value = odgovor.nacrt.opis;
            kategorija.value = odgovor.nacrt.kategorija;
            poruka.textContent = 'Učitan je sačuvani nacrt.';
        } else {
            poruka.textContent = odgovor.poruka;
        }
    });
}

function sacuvajNacrt() {
    const podaci = {
        naslov: naslov.value,
        opis: opis.value,
        kategorija: kategorija.value
    };
    posaljiZahtjev('POST', '/nacrt', podaci, function (odgovor) {
        poruka.textContent = odgovor.poruka;
    });
}

function obrisiNacrt() {
    posaljiZahtjev('POST', '/nacrt/obrisi', null, function (odgovor) {
        naslov.value = '';
        opis.value = '';
        kategorija.value = '';
        poruka.textContent = odgovor.poruka;
    });
}