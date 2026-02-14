function edadFutura(edad){
    let suma = 10;
    suma = edad + suma;
    alert(`En diez años tendrás ${suma} años`);
}
let edad = prompt("Ingrese su edad");
edad = parseInt(edad);

if (edad) {
    edadFutura(edad);
} else {
    alert("Error Solo se pueden escribir números");
}
