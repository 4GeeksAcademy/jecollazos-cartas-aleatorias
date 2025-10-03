import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");

  let palo1 = document.getElementById("palo1");
  let numero = document.getElementById("numero");
  let palo2 = document.getElementById("palo2");

  if (!numero || !palo1 || !palo2) {
    return; 
  }

  let cartas = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  let indiceAleatorio = Math.floor(Math.random() * cartas.length);
  let cartaEscogida = cartas[indiceAleatorio];
  numero.innerHTML = cartaEscogida; 

  let coloresPalos = [
    { color: "red", palo: "♦" },
    { color: "black", palo: "♣" },
    { color: "red", palo: "♥" },
    { color: "black", palo: "♠" }
  ];

  let paloElegido = coloresPalos[Math.floor(Math.random() * coloresPalos.length)];

  palo1.innerText = paloElegido.palo;
  palo2.innerText = paloElegido.palo;
  palo1.style.color = paloElegido.color;
  palo2.style.color = paloElegido.color;
  numero.style.color = paloElegido.color; 
};