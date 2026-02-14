function calcularPromedio(num1,num2,num3){
    let promedio
    promedio=(num1+num2+num3)/3
    alert(`su promedio es ${promedio}`)
}
let num1=prompt("ingrese su primera nota");
num1=parseInt(num1)
let num2=prompt("ingrese su segunda nota");
let num3=prompt("ingrese su tercera nota");
calcularPromedio(num1,num2,num3);