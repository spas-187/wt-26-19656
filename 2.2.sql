CREATE DATABASE evidencija;
USE evidencija;

CREATE TABLE prijave (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(100) NOT NULL,
    internaNapomena VARCHAR(255)
);

INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
    ('Radionica fotografije', 'foto@example.com', 'Kasni sa uplatom, provjeriti.'),
    ('Kurs programiranja', 'kurs@example.com', 'Predavač traži veći honorar.'),
    ('Planinarski izlet', 'izlet@example.com', 'Odbiti ako nema osiguranja.'),
    ('Turnir u šahu', 'sah@example.com', 'Prednost pri izboru termina.');