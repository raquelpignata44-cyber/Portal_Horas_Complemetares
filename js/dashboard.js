// Indicadores conectados à base de dados compartilhada.
const aluno = JSON.parse(localStorage.getItem("estudanteLogado") || "null");

if (!aluno || !buscarCurso(aluno.curso)) location.replace("login.html");
else {
     const id = String(aluno.id), curso = aluno.curso, total = buscarCurso(curso).horas;
     const lista = listarAtividadesDoAluno(id), aprovadas = calcularHorasAprovadas(id);
     const percentual = calcularProgresso(id, curso), minimo = calcularMinimoPorCategoria(curso);
     const texto = (id, valor) => document.getElementById(id).textContent = valor;
     texto("nomeAluno", aluno.nome);
     texto("horasExigidas", total + " horas");
     texto("horasAprovadas", aprovadas + " horas");
     texto("horasPendentes", lista.filter(a => a.status === "pendente").reduce((s,a) => s+a.horasSolicitadas,0) + " horas");
     texto("horasRestantes", calcularHorasRestantes(id,curso) + " horas");
     texto("progressoTexto", percentual.toFixed(1) + "% concluído");
     texto("percentualGeral", percentual.toFixed(1) + "%");
     texto("totalAprovado", aprovadas + "h / " + total + "h");
 document.getElementById("barraGeral").style.width = percentual + "%";
 for (const [categoria,sufixo] of [["Ensino","Ensino"],["Pesquisa","Pesquisa"],["Extensão","Extensao"]]) {
    const horas = calcularHorasPorCategoria(id,categoria);
    texto("mapaHoras"+sufixo, horas+"h / "+minimo+"h mín.");
    texto("mapaPercentual"+sufixo, Math.min(100,horas/minimo*100).toFixed(0)+"% do mínimo");
 }
    texto("situacaoCurso", concluiuHorasComplementares(id,curso) ? "Requisitos cumpridos!" : "É necessário cumprir o total e os mínimos de cada categoria.");
    // ORGANIZAÇÃO DAS ATIVIDADES DO ESTUDANTE

const painel = document.getElementById("listaAtividadesAluno");

painel.innerHTML = "";

// Mensagem quando não existem atividades

if (!lista.length) {

    painel.textContent = "Nenhuma atividade cadastrada.";

}

// Criação dos cartões individuais

for (const a of lista) {

    const item = document.createElement("article");

    item.className = "atividade-aluno";


    // CABEÇALHO DA ATIVIDADE

    const cabecalho = document.createElement("div");

    cabecalho.className = "atividade-cabecalho";


    // Nome e categoria

    const identificacao = document.createElement("div");

    const titulo = document.createElement("h4");

    titulo.textContent = a.nome || "Atividade sem nome";

    const categoria = document.createElement("p");

    categoria.className = "atividade-categoria";

    categoria.textContent = "Categoria: " + a.categoria;

    identificacao.append(titulo, categoria);


    // STATUS DA ATIVIDADE

    const status = document.createElement("span");

    status.className = "status-atividade";

    if (a.status === "aprovado") {

        status.classList.add("aprovado");

        status.textContent = "Aprovado";

    } else if (a.status === "reprovado") {

        status.classList.add("reprovado");

        status.textContent = "Reprovado";

    } else if (a.status === "pendente") {

        status.classList.add("pendente");

        status.textContent = "Pendente";

    } else {

        status.textContent = a.status || "Não informado";

    }

    cabecalho.append(identificacao, status);

    item.append(cabecalho);


    // ORGANIZAÇÃO DAS HORAS

    const grupoHoras = document.createElement("div");

    grupoHoras.className = "atividade-horas";


    // Horas solicitadas

    const horasSolicitadas = document.createElement("div");

    horasSolicitadas.className = "atividade-hora";

    const rotuloSolicitadas = document.createElement("span");

    rotuloSolicitadas.textContent = "Horas solicitadas";

    const valorSolicitadas = document.createElement("strong");

    valorSolicitadas.textContent = a.horasSolicitadas + "h";

    horasSolicitadas.append(
        rotuloSolicitadas,
        valorSolicitadas
    );


    // Horas validadas

    const horasValidadas = document.createElement("div");

    horasValidadas.className = "atividade-hora";

    const rotuloValidadas = document.createElement("span");

    rotuloValidadas.textContent = "Horas validadas";

    const valorValidadas = document.createElement("strong");

    valorValidadas.textContent = (a.horasValidadas ?? 0) + "h";

    horasValidadas.append(
        rotuloValidadas,
        valorValidadas
    );


    // Adiciona os dois cartões de horas

    grupoHoras.append(
        horasSolicitadas,
        horasValidadas
    );

    item.append(grupoHoras);


    // JUSTIFICATIVA DO COORDENADOR

    if (a.justificativa) {

        const justificativa = document.createElement("div");

        justificativa.className = "atividade-justificativa";

        const tituloJustificativa = document.createElement("strong");

        tituloJustificativa.textContent =
            "Justificativa do coordenador";

        const motivo = document.createElement("p");

        motivo.textContent = a.justificativa;

        justificativa.append(
            tituloJustificativa,
            motivo
        );

        item.append(justificativa);

    }


    // Adiciona a atividade ao painel

    painel.append(item);

}
 document.getElementById("sair").addEventListener("click",()=>localStorage.removeItem("estudanteLogado"));
}
