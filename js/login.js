
// Recupera os estudantes cadastrados
const estudantes = JSON.parse(
    localStorage.getItem("estudantes")
) || [];

// Identifica o formulário
const formulario = document.getElementById("formLogin");

// Identifica o campo de mensagem
const mensagemErro = document.getElementById("mensagemErro");

// Verifica os dados quando o estudante tenta entrar
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recupera o e-mail e a senha digitados
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    // Procura o estudante cadastrado
    const estudanteEncontrado = estudantes.find(function(estudante) {
        return estudante.email.toLowerCase() === email.toLowerCase()
            && estudante.senha === senha;
    });

    // Verifica se encontrou o estudante
    if (estudanteEncontrado) {

        // Salva os dados do estudante que entrou
        localStorage.setItem(
            "estudanteLogado",
            JSON.stringify(estudanteEncontrado)
        );

        // Abre o perfil do estudante
        window.location.href = "dashboard.html";

    } else {

        mensagemErro.textContent = "E-mail ou senha incorretos.";
    }

});
