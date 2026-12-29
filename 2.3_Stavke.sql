CREATE DATABASE skladiste;
USE skladiste;

CREATE TABLE stavka (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kategorija VARCHAR(100) NOT NULL,
    kolicina INT NOT NULL
);

INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
    ('Sveska A4', 'Papir', 40),
    ('Tastatura', 'Elektronika', 7),
    ('Hemijska olovka', 'Pribor', 120),
    ('Papir za printer', 'Papir', 15),
    ('Miš', 'Elektronika', 12),
    ('Gumica', 'Pribor', 30),
    ('Monitor', 'Elektronika', 4);