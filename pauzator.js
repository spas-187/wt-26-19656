function generisiPlan(n, k) {
  let plan = "";
  for (let i = 1; i <= n; i++) {
    plan += "Ponavljanje " + i + "\n";

    if (i % k == 0 && i < n) {
      plan += "--- Pauza ---\n";
    }
  }
  return plan;
}

function procitajPozitivanCijeliBroj(tekst) {
  if (tekst === null || tekst.trim() === "") {
    return null;
  }
  let broj = Number(tekst);
  if (broj !== broj) return null;                         
  if (broj === Infinity || broj === -Infinity) return null;
  if (broj % 1 !== 0) return null;                         
  if (broj < 1) return null;                           
  return broj;
}

let n = procitajPozitivanCijeliBroj(prompt("Unesite broj ponavljanja n (pozitivan cijeli broj):", ""));
if (n === null) {
  alert("Neispravan unos za n. Potreban je pozitivan cijeli broj.");
} else {
  let k = procitajPozitivanCijeliBroj(prompt("Unesite broj ponavljanja k nakon kojih slijedi pauza (pozitivan cijeli broj):", ""));
  if (k === null) {
    alert("Neispravan unos za k. Potreban je pozitivan cijeli broj.");
  } else {
    let plan = generisiPlan(n, k);
    console.log(plan);
    alert(plan);
  }
}