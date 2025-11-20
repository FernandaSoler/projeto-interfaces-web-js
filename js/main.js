// main.js - Controla navegação SPA e inicializações
function carregarPagina(pagina) {
  document.getElementById("conteudo").innerHTML = pages[pagina];

  if (pagina === "contato") {
    document.getElementById("formContato").addEventListener("submit", validarFormulario);
  }
  if (pagina === "home") {
    const botao = document.getElementById("verProjetos");
    botao.addEventListener("click", () => carregarPagina("projetos"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarTemaSalvo();

  // Botão de tema
  const botaoTema = document.createElement("div");
  botaoTema.textContent = "🌗 Tema";
  botaoTema.classList.add("theme-toggle");
  botaoTema.addEventListener("click", alternarTema);
  document.body.appendChild(botaoTema);

  // Navegação SPA
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const page = e.target.getAttribute("data-page");
      carregarPagina(page);
    });
  });

  carregarPagina("home");
});
