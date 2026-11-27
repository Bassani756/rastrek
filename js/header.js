// Dá fundo ao cabeçalho depois que a página rola e preenche o ano do rodapé
(function () {
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
