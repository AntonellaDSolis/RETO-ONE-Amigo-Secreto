// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaDeAmigos = [];

function agregarAmigo(){
    let nuevoAmigo = document.getElementById("amigo").value;
    listaDeAmigos = listaDeAmigos.concat(nuevoAmigo);
    limpiarCaja();

    console.log(`Se ha agregado a: ${nuevoAmigo}.`);
}

function limpiarCaja(){
    document.querySelector("#amigo").value = "";
}

function sortearAmigo(){
    let indice = Math.floor(Math.random() * (listaDeAmigos.length));
    console.log(indice);
    console.log(listaDeAmigos);
    alert(`Ha salido sorteado: ${listaDeAmigos[indice]}`);
}