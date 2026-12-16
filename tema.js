/* Aplica o tema salvo no navegador antes de desenhar a página, para não piscar.
   Sem tema salvo, segue o tema do sistema (claro ou escuro). */
(function () {
  try {
    var tema = localStorage.getItem("tema") || "auto";
    var destaque = localStorage.getItem("destaque") || "amarelo";
    if (tema === "auto") tema = matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro";
    document.documentElement.dataset.tema = tema;
    document.documentElement.dataset.destaque = destaque;
  } catch (e) {}
})();
