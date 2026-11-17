// Modo claro / escuro
// O JavaScript só troca o atributo data-tema no <html>.

// 1. Antes de a página aparecer: aplica o modo guardado ou, na primeira
//    visita, o modo preferido no sistema operativo.

(function () {
  var guardado = null;
  try {
    guardado = localStorage.getItem("acn-tema");
  } catch (erro) {}

  var preferenciaEscura = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var tema = guardado || (preferenciaEscura ? "escuro" : "claro");
  document.documentElement.setAttribute("data-tema", tema);
})();

// 2. Quando a página estiver carregada: liga o botão de alternar.
document.addEventListener("DOMContentLoaded", function () {
  var botao = document.querySelector(".tema-botao");
  if (!botao) return;

  function atualizarBotao() {
    var escuro = document.documentElement.getAttribute("data-tema") === "escuro";
    botao.setAttribute("aria-pressed", escuro);
    botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
  }

  botao.addEventListener("click", function () {
    var escuro = document.documentElement.getAttribute("data-tema") === "escuro";
    var novo = escuro ? "claro" : "escuro";
    document.documentElement.setAttribute("data-tema", novo);
    try {
      localStorage.setItem("acn-tema", novo);
    } catch (erro) {}
    atualizarBotao();
  });

  atualizarBotao();
});
