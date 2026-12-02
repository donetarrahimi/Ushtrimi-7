const piket = [35, 48, 60, 75, 82, 90, 50];

const piketKaluese = piket.filter(p => p >= 50);

const piketBonus = piketKaluese.map(p => p + 5);

const shumaPikeve = piketBonus.reduce(
    (total, p) => total + p, 0
);

console.log("Detyra 8");
console.log("Piket kaluese:", piketKaluese);
console.log("Piket me bonus:", piketBonus);
console.log("Shuma:", shumaPikeve);
