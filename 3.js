function napraviResurs(pocetnaKolicina) {
  if (typeof pocetnaKolicina !== "number" || !(pocetnaKolicina >= 0) || pocetnaKolicina === Infinity) {
    throw new Error("Početna količina mora biti nenegativan broj!");
  }

  let stanje = pocetnaKolicina; 

  const potrosi = function (kolicina) {
    if (typeof kolicina !== "number" || !(kolicina >= 0) || kolicina > stanje) {
      return false; 
    }
    stanje = stanje - kolicina;
    return true; 
  };

  const preostalo = function () {
    return stanje;
  };

  return {
    potrosi: potrosi,
    preostalo: preostalo
  };
}


const papir = napraviResurs(100);
const minute = napraviResurs(30);

console.log(papir.potrosi(40));  
console.log(papir.preostalo());  
console.log(minute.preostalo()); 

console.log(minute.potrosi(50)); 
console.log(minute.preostalo());

console.log(papir.potrosi(-5));  
console.log(papir.preostalo());  

console.log(minute.potrosi(30)); 
console.log(minute.preostalo()); 
console.log(papir.preostalo());  
console.log(papir.stanje);    