// Recupera os dados do estudante conectado
const estudanteLogado = JSON.parse(
    localStorage.getItem("estudanteLogado")
);

// Verifica se existe um estudante conectado
if (!estudanteLogado) {

    window.location.href = "login.html";

} else {

    // Exibe os dados do estudante
    document.getElementById("nome").textContent = estudanteLogado.nome;

    document.getElementById("matricula").textContent = estudanteLogado.matricula;

    document.getElementById("curso").textContent = estudanteLogado.curso;

    document.getElementById("email").textContent = estudanteLogado.email;

    document.getElementById("horasExigidas").textContent = buscarCurso(estudanteLogado.curso)?.horas ?? estudanteLogado.horasExigidas;

}

// Configura o botão Sair
document.getElementById("btnSair").addEventListener("click", function() {

    localStorage.removeItem("estudanteLogado");

    window.location.href = "login.html";

});