// Teclado de piano tocable al pie de la portada
(() => {
  const teclado = document.getElementById("teclado");
  const GRADOS = [0, 2, 4, 5, 7, 9, 11]; // do re mi fa sol la si
  const CON_NEGRA = [0, 1, 3, 4, 5];     // blancas que llevan una negra a la derecha
  const DO_CENTRAL = 28;                  // índice de blanca del do central (C4)
  let anchoPrevio = 0;

  function dibujar() {
    const ancho = teclado.clientWidth;
    if (ancho === anchoPrevio) return;
    anchoPrevio = ancho;

    const tecla = Math.min(48, Math.max(34, ancho / 28)); // ancho de cada tecla blanca, en px
    const n = Math.ceil(ancho / tecla) + 2;
    const inicio = DO_CENTRAL - Math.floor(n / 2);
    const fila = document.createElement("div");
    fila.className = "teclas";
    fila.style.setProperty("--tecla", `${tecla}px`);
    fila.style.left = `${(ancho - n * tecla) / 2}px`; // centra el do central

    for (let i = 0; i < n; i++) {
      const b = inicio + i;
      const octava = Math.floor(b / 7);
      const grado = ((b % 7) + 7) % 7;
      const midi = 12 * (octava + 1) + GRADOS[grado];

      const blanca = document.createElement("span");
      blanca.className = "tecla blanca";
      blanca.dataset.nota = midi;
      fila.append(blanca);

      if (CON_NEGRA.includes(grado)) {
        const negra = document.createElement("span");
        negra.className = "tecla negra";
        negra.dataset.nota = midi + 1;
        negra.style.left = `${(i + 1) * tecla}px`;
        fila.append(negra);
      }
    }
    teclado.replaceChildren(fila);
  }

  let audio;
  // Sonido tipo piano: tres armónicos con ataque corto y caída larga
  function sonar(midi) {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime;
    const f = 440 * 2 ** ((midi - 69) / 12);

    const volumen = audio.createGain();
    volumen.gain.setValueAtTime(0.0001, t);
    volumen.gain.exponentialRampToValueAtTime(0.3, t + 0.008);
    volumen.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);

    const filtro = audio.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.value = 2800;
    filtro.connect(volumen).connect(audio.destination);

    [[1, "triangle", 1], [2, "sine", 0.35], [3, "sine", 0.12]].forEach(([mult, tipo, g]) => {
      const osc = audio.createOscillator();
      const nivel = audio.createGain();
      osc.type = tipo;
      osc.frequency.value = f * mult;
      nivel.gain.value = g;
      osc.connect(nivel).connect(filtro);
      osc.start(t);
      osc.stop(t + 1.9);
    });
  }

  let presionando = false;
  let ultima = null;

  function tocar(e) {
    const tecla = document.elementFromPoint(e.clientX, e.clientY)?.closest(".tecla");
    if (!tecla || tecla === ultima || !teclado.contains(tecla)) return;
    ultima = tecla;
    sonar(Number(tecla.dataset.nota));
    tecla.classList.remove("sonando");
    void tecla.offsetWidth; // reinicia la animación si se toca seguido
    tecla.classList.add("sonando");
    document.getElementById("pista")?.classList.add("usada");
  }

  teclado.addEventListener("pointerdown", (e) => {
    presionando = true;
    ultima = null;
    tocar(e);
  });
  // Arrastrar sobre las teclas hace un glissando
  teclado.addEventListener("pointermove", (e) => presionando && tocar(e));
  const soltar = () => {
    presionando = false;
    ultima = null;
  };
  window.addEventListener("pointerup", soltar);
  window.addEventListener("pointercancel", soltar);
  teclado.addEventListener("animationend", (e) => e.target.classList.remove("sonando"));

  dibujar();
  new ResizeObserver(dibujar).observe(teclado);
})();
