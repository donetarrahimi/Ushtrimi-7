function llogarit(a, b, veprimi) {
    return veprimi(a, b);
}

const mbledhje = (a, b) => a + b;
const shumezim = (a, b) => a * b;

console.log("Detyra 3");
console.log(llogarit(12, 4, mbledhje));
console.log(llogarit(12, 4, shumezim));
