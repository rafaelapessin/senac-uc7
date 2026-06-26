// 1. Localiza os botões e o formulário na página
const botaoEnviar = document.getElementById("btnEnviar");
const botaoLimpar = document.getElementById("btnLimpar");
const formulario = document.getElementById("formContato");

// 2. Define o que acontece no clique do botão Enviar
botaoEnviar.onclick = function() {
  const nomeUsuario = document.getElementById("nome").value;
  alert("Olá, " + nomeUsuario + "! A sua mensagem foi enviada com sucesso!");
};

// 3. Define o que acontece no clique do botão Limpar
botaoLimpar.onclick = function() {
  formulario.reset();
  alert("Formulário limpo!");
};
