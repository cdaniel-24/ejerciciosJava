function pedirCiudad(ciudad){
    let mensaje="vives en";
    let con= `${mensaje} ${ciudad}`;
    alert(con);
}
let ciudad= prompt("ingrese su ciudad")
pedirCiudad(ciudad)