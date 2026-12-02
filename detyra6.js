const numrat = [12, 5, 28, 9, 34, 17, 40, 3];

const numratCift = numrat.filter(n => n % 2 === 0);

const numratMbi15 = numrat.filter(n => n > 15);

console.log("Detyra 6");

console.log("Numrat cift:", numratCift);
console.log(numratCift.length);

console.log("Numrat mbi 15:", numratMbi15);
console.log(numratMbi15.length);
