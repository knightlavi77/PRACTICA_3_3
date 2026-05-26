
function enviardatos(){

let nombre = document.getElementById("nombre").value;
let correo = document.getElementById("correo").value;
let edad = parseInt(document.getElementById("edad").value);
    
localStorage.setItem("nombreusuario", nombre);
localStorage.setItem("correoacceso", correo);
localStorage.setItem("mayoriaedad", edad);
window.location.href = "juegos.html";
if (edad >= 18){
alert("Bienvenido " + nombre + ". Puedes acceder a la sección ESRB A0");}        

else
    {
    alert("Bienvenido " + nombre + ". Debido a tu edad se restringe el acceso  a la sección ESRB A0");

}

}

function mostrardatos(){
    let registro =localStorage.getItem("nombreusuario");
    document.getElementById("resultado").innerHTML = registro;

}

function condicion(){
    
}

function conectarm1(){
    alert("Estas a punto de iniciar el juego Monkey Island 1")
}

function conectarm2(){
    alert("Esta por iniciar el juego Monkey Island 2")
}

function conectarm3(){
    alert("Esta por iniciar el juego Monkey Island 3")
}

