// Carrossel de serviços: setas, bolinhas e deslize (a rolagem é feita pelo CSS)
(function () {
  const track = document.getElementById("servicesTrack");
  const dotsBox = document.getElementById("servicesDots");
  const cards = Array.from(track.children);

  // Distância entre o início de um card e o do próximo
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;

  const dots = cards.map((_, i) => {
    const b = document.createElement("button");
    b.className = "services__dot";
    b.setAttribute("aria-label", "Ir para o serviço " + (i + 1));
    b.addEventListener("click", () => track.scrollTo({ left: step() * i }));
    dotsBox.appendChild(b);
    return b;
  });

  function updateDots() {
    const i = Math.round(track.scrollLeft / step());
    dots.forEach((d, n) => d.classList.toggle("is-active", n === i));
  }

  document.getElementById("servicesPrev").addEventListener("click", () => track.scrollBy({ left: -step() }));
  document.getElementById("servicesNext").addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", updateDots, { passive: true });
  updateDots();
})();
