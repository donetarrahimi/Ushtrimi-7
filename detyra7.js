const shpenzimet = [25, 40, 15, 60, 30, 10, 20];

const shuma = shpenzimet.reduce(
    (total, vlera) => total + vlera, 0
);

const mesatarja = shuma / shpenzimet.length;

const mbiMesataren = shpenzimet.filter(
    vlera => vlera > mesatarja
);

console.log("Detyra 7");
console.log("Shuma:", shuma);
console.log("Mesatarja:", mesatarja.toFixed(2));
console.log("Mbi mesataren:", mbiMesataren);
