// formValidation.js - Verifica e alerta o usuário sobre erros
function validarFormulario(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagemInput').value.trim();
  const aviso = document.getElementById('mensagem');

  if (!nome || !email || !mensagem) {
    aviso.textContent = "⚠️ Por favor, preencha todos os campos.";
    aviso.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    aviso.textContent = "⚠️ E-mail inválido.";
    aviso.style.color = "red";
    return;
  }

  aviso.textContent = "✅ Mensagem enviada com sucesso!";
  aviso.style.color = "green";

  // Armazena dados no localStorage
  localStorage.setItem("ultimoContato", JSON.stringify({ nome, email, mensagem }));

  document.getElementById('formContato').reset();
}
