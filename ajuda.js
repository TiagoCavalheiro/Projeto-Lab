window.addEventListener("DOMContentLoaded", function () {
  const botaoAbrir = document.querySelector("#helpButton");
  const modal = document.querySelector("#helpModal");
  const botaoFechar = document.querySelector("#closeHelpButton");
  if (!botaoAbrir || !modal || !botaoFechar) return;

  function abrirAjuda() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function fecharAjuda() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  botaoAbrir.addEventListener("click", abrirAjuda);
  botaoFechar.addEventListener("click", fecharAjuda);

  const botaoHero = document.querySelector("#heroHelpButton");
  if (botaoHero) botaoHero.addEventListener("click", abrirAjuda);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) fecharAjuda();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      fecharAjuda();
    }
  });
});
