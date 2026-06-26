// SELEÇÃO DE ELEMENTOS DO DOM
const formulario = document.getElementById("formContato");
const mensagem = document.getElementById("mensagem");
const btnLimpar = document.getElementById("btnLimpar");

// CONFIGURAÇÃO DO BOTÃO "LIMPAR"
btnLimpar.addEventListener("click", function () {
    formulario.reset();
    mensagem.innerHTML = "";
});

// VALIDAÇÃO DO WHATSAPP (APENAS NÚMEROS)
const inputWhatsapp = document.getElementById("whatsapp");

inputWhatsapp.addEventListener("input", function () {
    // O código abaixo substitui tudo o que NÃO for número (\D) por nada ("")
    this.value = this.value.replace(/\D/g, "");
});

// CONFIGURAÇÃO DO ENVIO (SUBMIT) DO FORMULÁRIO COM PYTHON
formulario.addEventListener("submit", async function (event) {
    // Bloqueia o recarregamento nativo da página HTML
    event.preventDefault();

    // Coleta os valores digitados nos inputs específicos do seu HTML
    const dadosFormulario = {
        Nome: document.getElementById("nome").value,
        Email: document.getElementById("email").value,
        WhatsApp: document.getElementById("whatsapp").value,
        MensagemTexto: document.getElementById("mensagemTexto").value
    };

    try {
        // Envia os dados para a API Python Flask via POST
        const resposta = await fetch("http://localhost:5000/enviar-contato", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosFormulario)
        });

        const resultado = await resposta.json();

        if (resposta.ok) {
            // Abre a caixinha nativa de sucesso na tela do usuário
            alert("Mensagem enviada com sucesso! Os dados foram salvos na planilha.");
            formulario.reset(); // Limpa os campos do formulário
        } else {
            // Abre a caixinha nativa mostrando o erro do servidor
            alert("Erro no servidor: ${resultado.mensagem}");
        }

    } catch (erro) {
        // Abre a caixinha nativa informando erro de conexão (servidor desligado)
        console.error('Erro de conexão:', erro);
        alert("Erro ao conectar ao servidor.\nCertifique-se de que o Python (app.py) está rodando no terminal.");
    }
});
