// Credenciais do coordenador
const emailCoordenador = "coordenador@undf.edu.br";
const senhaCoordenador = "coord2026@";

// Localizamos o formulário
const formulario = document.getElementById("formLoginCoordenador");

// Detectamos o envio do formulário
formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    // Recuperamos os dados preenchidos
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    // Verificamos as credenciais
    if (email.toLowerCase() === emailCoordenador &&
        senha === senhaCoordenador) {

        window.location.href = "coordenador.html";

    } else {

        document.getElementById("mensagem").textContent =
            "E-mail ou senha incorretos.";

    }

});