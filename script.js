const palabras = [
  { palabra: "HIERRO", pista: "Metal usado en construcción" },
  { palabra: "ALUMINIO", pista: "Metal liviano de latas" },
  { palabra: "COBRE", pista: "Conduce electricidad" },
  { palabra: "ORO", pista: "Metal precioso amarillo" },
  { palabra: "PLATA", pista: "Metal precioso gris" },
  { palabra: "TITANEO", pista: "Muy resistente y liviano" },
  { palabra: "PLATINO", pista: "Metal caro y resistente" },
  { palabra: "NIQUEL", pista: "Usado en monedas" },
  { palabra: "ZINC", pista: "Protege contra la corrosión" },
  { palabra: "MERCURIO", pista: "Metal líquido" },
  { palabra: "PLOMO", pista: "Metal pesado y tóxico" },
  { palabra: "MAGNESIO", pista: "Arde con luz blanca" },
  { palabra: "TUNGSTENO", pista: "Resiste altas temperaturas" },
  { palabra: "LITIO", pista: "Usado en baterías" },
  { palabra: "ESTAÑO", pista: "Usado en soldaduras" }
];

let seleccion = palabras[Math.floor(Math.random() * palabras.length)];
let palabra = seleccion.palabra;

let intentos = 3;
let tiempo = 60;

document.getElementById("pista").textContent = "Pista: " + seleccion.pista;
document.getElementById("longitud").textContent = "Letras: " + palabra.length;

// ⏳ TEMPORIZADOR
let contador = setInterval(() => {
  tiempo--;
  document.getElementById("timer").textContent = "Tiempo: " + tiempo;

  if (tiempo <= 0) {
    terminar("Se acabó el tiempo 😢");
  }
}, 1000);

// 🎮 FUNCIÓN PRINCIPAL
function verificar() {
  if (intentos <= 0) return;

  let input = document.getElementById("input");
  let intento = input.value.toUpperCase();

  if (intento.length !== palabra.length) {
    document.getElementById("mensaje").textContent = "Debe tener " + palabra.length + " letras";
    return;
  }

  let fila = document.createElement("div");
  fila.classList.add("fila");

  for (let i = 0; i < palabra.length; i++) {
    let cuadro = document.createElement("div");
    cuadro.classList.add("cuadro");
    cuadro.textContent = intento[i];

    if (intento[i] === palabra[i]) {
      cuadro.classList.add("verde");
    } else if (palabra.includes(intento[i])) {
      cuadro.classList.add("amarillo");
    } else {
      cuadro.classList.add("gris");
    }

    fila.appendChild(cuadro);
  }

  document.getElementById("tablero").appendChild(fila);

  intentos--;
  document.getElementById("intentos").textContent = "Intentos: " + intentos;

  if (intento === palabra) {
    terminar("¡Ganaste! 🎉");
  } else if (intentos === 0) {
    terminar("Perdiste 😢. Era: " + palabra);
  }

  input.value = "";
}

// 🛑 TERMINAR JUEGO
function terminar(mensaje) {
  document.getElementById("mensaje").textContent = mensaje;
  document.getElementById("input").disabled = true;
  clearInterval(contador);
}