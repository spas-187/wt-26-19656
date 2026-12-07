function dodajDva(broj) {
  return broj + 2;
}

console.log(dodajDva(1));  
console.log(dodajDva(2));  
console.log(dodajDva(10)); 

function jednom(callback) {
  let pozvano = false;
  let rezultat;

  return function (...argumenti) {
    if (!pozvano) {
      rezultat = callback(...argumenti);
      pozvano = true;
    }
    return rezultat;
  };
}

const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));  
console.log(jednomFunkcija(10)); 
console.log(jednomFunkcija(9001)); 

