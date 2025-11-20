// storage.js - Gerencia preferências salvas
function aplicarTemaSalvo() {
  const tema = localStorage.getItem("tema");
  if (tema === "dark") {
    document.body.classList.add("dark-mode");
  }
}

function alternarTema() {
  document.body.classList.toggle("dark-mode");
  const tema = document.body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("tema", tema);
}
