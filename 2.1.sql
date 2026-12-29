CREATE DATABASE zaliha;
USE zaliha;

CREATE TABLE artikli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT NOT NULL
);

INSERT INTO artikli (naziv, kolicina) VALUES
    ('Sveska A4', 25),
    ('Hemijska olovka', 100),
    ('Kalkulator', 3),
    ('Ruksak', 0);