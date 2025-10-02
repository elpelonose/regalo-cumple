const palito = document.querySelector(".palito");
const manecilla = document.querySelector(".manecilla");
const tapa = document.querySelector(".tapa");

let isDragging = false;
let vueltas = 0;
let lastAngle = 0;

// Iniciar arrastre
manecilla.addEventListener("mousedown", () => {
  isDragging = true;
});

// Soltar
document.addEventListener("mouseup", () => {
  isDragging = false;
});

// Seguir el mouse
document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  const cuerpo = document.querySelector(".cuerpo");
  const rect = cuerpo.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  let rad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
  let angle = rad * (180 / Math.PI) - 90;

  if (angle < 0) angle += 360;

  let diff = angle - lastAngle;
  if (diff < -180) diff += 360;
  if (diff > 180) diff -= 360;

  if (Math.abs(diff) > 0) {
    if (lastAngle !== 0) {
      if (lastAngle > 300 && angle < 60) vueltas++;
    }
    lastAngle = angle;
  }

  palito.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

  if (vueltas >= 8) {
    lanzarConfeti();
    abrirCaja();
    vueltas = 0;
    isDragging = false;
  }
});

// 🎉 Confeti
function lanzarConfeti() {
  confetti({
    particleCount: 200,
    spread: 70,
    origin: { y: 0.6 }
  });
}

// 🎁 Abrir caja
function abrirCaja() {
  tapa.classList.add("abierta");
  lanzarConfeti();

  // Mostrar overlay
  const overlay = document.querySelector(".overlay");
  overlay.classList.add("mostrar");

  // Peluche aparece después de 1s (para que la animación del overlay ocurra primero)
  setTimeout(() => {
    document.querySelector(".peluche-img").classList.add("mostrar");
  }, 1000);

  // Mensaje aparece después de 1.5s
  setTimeout(() => {
    document.querySelector(".mensaje").classList.add("mostrar");
  }, 1500);
  // Mostrar flecha después de que aparezca el mensaje
setTimeout(() => {
  const flecha = document.querySelector(".flecha-continuar");
  flecha.classList.add("mostrar");

  // Opcional: agregar evento para continuar con otra animación
  flecha.addEventListener("click", () => {
    alert("Aquí empieza la siguiente animación 🎬");
    // O llama a otra función de animación
  });
}, 2000); // 2s después de abrir caja

}

