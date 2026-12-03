const formulario = document.getElementById("formCadastro");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();


const nome = document.getElementById("nome").value.trim();

const matricula = document.getElementById("matricula").value.trim();

const email = document.getElementById("email").value.trim();

const senha = document.getElementById("senha").value;

const curso = document.getElementById("curso").value;


let estudantes = JSON.parse(
    localStorage.getItem("estudantes")
) || [];


const matriculaExiste = estudantes.some(
    estudante => estudante.matricula === matricula
);

if (matriculaExiste) {

    document.getElementById("mensagem").textContent =
        "Esta matrícula já está cadastrada!";

    return;
}


const emailExiste = estudantes.some(
    estudante =>
        estudante.email.toLowerCase() === email.toLowerCase()
);

if (emailExiste) {

    document.getElementById("mensagem").textContent =
        "Este e-mail já está cadastrado!";

    return;
}

const cursoEncontrado = buscarCurso(curso);
if (!cursoEncontrado) return;

const novoEstudante = {

    id: Date.now(),

    nome: nome,

    matricula: matricula,

    email: email,

    senha: senha,

    curso: curso,

    horasExigidas: cursoEncontrado.horas

};

estudantes.push(novoEstudante);


localStorage.setItem(
    "estudantes",
    JSON.stringify(estudantes)
);


document.getElementById("mensagem").textContent =
    "Cadastro realizado com sucesso!";

formulario.reset();

});