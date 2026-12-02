const porosite = [
    {produkti: "Laptop", cmimi: 700, sasia: 2},
    {produkti: "Monitor", cmimi: 150, sasia: 3},
    {produkti: "Maus", cmimi: 20, sasia: 5},
    {produkti: "Tastierë", cmimi: 40, sasia: 4}
];

const llogaritTotalin = (cmimi, sasia) => cmimi * sasia;

const vlerat = porosite.map(
    p => llogaritTotalin(p.cmimi, p.sasia)
);

const porositeMbi300 = vlerat.filter(v => v > 300);

const teArdhurat = vlerat.reduce(
    (total, v) => total + v, 0
);

const shumaMbi300 = vlerat
    .filter(v => v > 300)
    .reduce((total, v) => total + v, 0);

console.log("Detyra 10");
console.log("Vlerat:", vlerat);
console.log("Porosite mbi 300:", porositeMbi300);
console.log("Te ardhurat totale:", teArdhurat);
console.log("Shuma mbi 300:", shumaMbi300);
