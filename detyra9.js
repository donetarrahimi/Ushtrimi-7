const produktet = [
    {emri: "Laptop", cmimi: 850},
    {emri: "Monitor", cmimi: 220},
    {emri: "Telefon", cmimi: 450},
    {emri: "Tablet", cmimi: 300},
    {emri: "Tastierë", cmimi: 50}
];

const produktetFiltruara = produktet.filter(
    p => p.cmimi > 250
);

const emrat = produktetFiltruara.map(p => p.emri);

const cmimiTotal = produktet.reduce(
    (total, p) => total + p.cmimi, 0
);

console.log("Detyra 9");

emrat.forEach(emri => console.log(emri));

console.log("Cmimi total:", cmimiTotal);
