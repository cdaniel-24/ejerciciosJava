function verificarNumero(num){
    if (num >0){
        alert("su numero es positivo");
    } else if (num <0){
        alert("su numero es negativo");
    } else {
        alert("su numero es 0");
    }
}
let num=prompt("ingrese un numero");
verificarNumero(num);