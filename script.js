let victoriasUsuario = 0;
let victoriasMaquina = 0;

// ERROR LÓGICO 1: Analizar la condición de corte
while (victoriasUsuario + victoriasMaquina < 3) {
  let jugada = prompt("Elige: Piedra, Papel o Tijera");
  // ERROR 2: Falta normalizar el texto ingresado
  jugada = jugada.trim().toLowerCase();

  let azar = Math.random();
  let jugadaMaquina = "";

  if (azar < 0.33) {
    jugadaMaquina = "piedra";
  } else if (azar < 0.66) {
    jugadaMaquina = "papel";
  } else {
    jugadaMaquina = "tijera";
  }

  console.log(`La máquina eligió: ${jugadaMaquina}`);
  while (victoriasUsuario + victoriasMaquina <= 3) {
    if (jugada === jugadaMaquina) {
      console.log("Empate");
    } else if (
      (jugada === "piedra" && jugadaMaquina === "tijera") ||
      (jugada === "papel" && jugadaMaquina === "piedra") ||
      (jugada === "tijera" && jugadaMaquina === "papel")
    ) {
      console.log("Ganaste");
      victoriasUsuario++;
    } else if (
      (jugada === "piedra" && jugadaMaquina === "papel") ||
      (jugada === "papel" && jugadaMaquina === "tijera") ||
      (jugada === "tijera" && jugadaMaquina === "piedra")
    ) {
      console.log("Perdiste");
      victoriasMaquina++;
    }
    console.log(`Victorias del usuario: ${victoriasUsuario}`);
    console.log(`Victorias de la máquina: ${victoriasMaquina}`);
    break;
  }
}

if (victoriasUsuario === 3) {
  console.log("¡Felicidades! Ganaste el juego.");
} else {
  console.log("Lo siento, perdiste el juego.");
}
