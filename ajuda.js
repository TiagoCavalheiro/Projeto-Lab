// ============================================================================
// ajuda.js
// Abre e fecha a janela de ajuda ("?") que explica como funciona o GameLens,
// tal como no Wordle ou no Termo.
// ============================================================================

window.addEventListener("DOMContentLoaded", function () {
  const botaoAbrir = document.querySelector("#helpButton");
  const modal = document.querySelector("#helpModal");
  const botaoFechar = document.querySelector("#closeHelpButton");

  if (!botaoAbrir || !modal || !botaoFechar) {
    return;
  }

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
  if (botaoHero) {
    botaoHero.addEventListener("click", abrirAjuda);
  }

  // Fechar ao clicar fora da caixa
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      fecharAjuda();
    }
  });

  // Fechar com a tecla Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      fecharAjuda();
    }
  });
});
