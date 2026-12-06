// decorations for the opening section
(() => {
  const section = document.querySelector(".source-closing");
  if (!section) return;
  const logo = section.querySelector(".scsa-closing-logo-wrap");
  ["left", "right"].forEach((side) => {
    const line = document.createElement("span");
    line.className = `scsa-line scsa-line--${side}`;
    line.setAttribute("aria-hidden", "true");
    logo?.appendChild(line);
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // small lights rising along the two sides, away from the text
  for (let i = 0; i < 16; i++) {
    const mote = document.createElement("i");
    const size = 5 + (i % 4) * 3;
    mote.className = "scsa-mote";
    mote.setAttribute("aria-hidden", "true");
    mote.style.cssText = `width:${size}px;height:${size}px;left:${i % 2 ? 80 + ((i * 7) % 18) : 2 + ((i * 5) % 18)}%;animation-duration:${8 + (i % 5) * 2}s;animation-delay:-${i * 1.3}s`;
    section.appendChild(mote);
  }

  const artifacts = [...section.querySelectorAll(".floating-artifact")];
  section.addEventListener("pointermove", (event) => {
    const x = event.clientX / innerWidth - 0.5;
    const y = event.clientY / innerHeight - 0.5;
    artifacts.forEach((el, i) => {
      const depth = 24 + (i % 2) * 22;
      el.style.translate = `${x * depth}px ${y * depth}px`;
    });
  });
})();
