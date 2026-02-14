function pedirNombre(nom){
    let mensaje= "Hola,";
    let con= `${mensaje} ${nom}`;
    alert(con);
}
let nom=prompt("ingrese su nombre");
pedirNombre(nom)