// AÇÃO QUE ALTERNA O TEMA DA PÁGINA //
var botaoTema = document.getElementById("btnTema"); // Busca o botão do tema no html //

if (botaoTema != null) { // Verifica se o botão existe //
  botaoTema.addEventListener("click", function() { // Escuta se o botão for apertado //
    document.body.classList.toggle("dark"); // Alterna a classe "dark" //
  });
}

// VALIDAÇÃO DE FORMULÁRIO //
var formulario = document.getElementById("formulario"); // Busca o formulário no página formulário //

if (formulario != null) { // Verifica se o formulário existe //

  var nome = document.getElementById("nome"); // Busca o campo nome //
  var email = document.getElementById("email"); // Busca o campo email //
  var mensagem = document.getElementById("mensagem"); // Busca o campo mensagem //
  var resposta = document.getElementById("mensagemResposta"); // Busca a área de resposta //

  formulario.addEventListener("submit", function(evento) { // Escuta se o formlário for enviado //

    evento.preventDefault(); // Ao clicar em enviar, o site não recarrega até a validação ser feita //

    if (nome.value == "" || email.value == "" || mensagem.value == "") { // Verifica se algum campo está vazio //
      alert("Preencha todos os campos!"); // Mostra alerta de erro //
      return;
    }

    if (email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) { // Verifica se o email é válido //
      alert("Digite um email válido!"); // Mostra o alerta de email inválido //
      return;
    }

    resposta.innerHTML = "Mensagem enviada com sucesso!"; // Mostra a mensagem de sucesso //

    // Limpa todos os campos se a mensagem foi enviada com sucesso //
    nome.value = "";
    email.value = "";
    mensagem.value = "";
  });
}