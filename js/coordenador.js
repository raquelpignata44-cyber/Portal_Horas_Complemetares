// Elementos das janelas personalizadas
const modalAvaliacao = document.getElementById("modalAvaliacao");
const modalMensagem = document.getElementById("modalMensagem");

const modalTitulo = document.getElementById("modalTitulo");
const modalDescricao = document.getElementById("modalDescricao");
const modalHoras = document.getElementById("modalHoras");
const modalJustificativa = document.getElementById("modalJustificativa");
const modalErro = document.getElementById("modalErro");

const modalConfirmar = document.getElementById("modalConfirmar");
const modalCancelar = document.getElementById("modalCancelar");

// Abre a janela de avaliação
function abrirModalAvaliacao(atividade, acao, aoConfirmar) {

    modalErro.textContent = "";
    modalHoras.value = "";
    modalJustificativa.value = "";

    modalConfirmar.classList.remove("aprovar", "rejeitar");

    if (acao === "aprovar") {

        modalTitulo.textContent = "Validar atividade";

        modalDescricao.textContent =
            "Quantas horas deseja validar? Máximo solicitado: " +
            atividade.horasSolicitadas + " horas.";

        modalHoras.style.display = "block";
        modalJustificativa.style.display = "none";

        modalHoras.min = 1;
        modalHoras.max = atividade.horasSolicitadas;
        modalHoras.step = "any";

        modalConfirmar.textContent = "Confirmar";
        modalConfirmar.classList.add("aprovar");

    } else {

        modalTitulo.textContent = "Rejeitar atividade";

        modalDescricao.textContent =
            "Informe o motivo da rejeição.";

        modalHoras.style.display = "none";
        modalJustificativa.style.display = "block";

        modalConfirmar.textContent = "Rejeitar";
        modalConfirmar.classList.add("rejeitar");
    }

    modalConfirmar.onclick = aoConfirmar;

    modalAvaliacao.classList.add("ativo");

    if (acao === "aprovar") {
        modalHoras.focus();
    } else {
        modalJustificativa.focus();
    }
}

// Fecha a janela de avaliação
function fecharModalAvaliacao() {
    modalAvaliacao.classList.remove("ativo");
    modalConfirmar.onclick = null;
}

// Botão de cancelar
modalCancelar.addEventListener("click", function() {
    fecharModalAvaliacao();
});

// Exibe uma mensagem personalizada
function mostrarMensagem(titulo, texto, icone) {

    document.getElementById("mensagemTitulo").textContent = titulo;

    document.getElementById("mensagemTexto").textContent = texto;

    document.getElementById("mensagemIcone").textContent = icone;

    modalMensagem.classList.add("ativo");

    document.getElementById("mensagemFechar").focus();
}

// Fecha a mensagem personalizada
document.getElementById("mensagemFechar")
    .addEventListener("click", function() {

        modalMensagem.classList.remove("ativo");

    });
// Recupera as atividades cadastradas pela Pessoa 3
let listaAtividadesPainel = listarAtividades();

// Recupera os estudantes cadastrados
const estudantesCadastrados = JSON.parse(
    localStorage.getItem("estudantes")
) || [];

// Atualiza os indicadores do painel
function atualizarIndicadores() {

    const total = listaAtividadesPainel.length;

    const pendentes = listaAtividadesPainel.filter(function(atividade) {
        return atividade.status === "pendente";
    }).length;

    const avaliadas = listaAtividadesPainel.filter(function(atividade) {
        return atividade.status === "aprovado" ||
               atividade.status === "reprovado";
    }).length;

    document.getElementById("totalSolicitacoes").textContent = total;
    document.getElementById("solicitacoesPendentes").textContent = pendentes;
    document.getElementById("solicitacoesAvaliadas").textContent = avaliadas;
}

// Exibe as atividades no painel
function exibirSolicitacoes() {

    const lista = document.getElementById("listaSolicitacoes");
    const mensagem = document.getElementById("mensagemSolicitacoes");

    lista.innerHTML = "";

    if (listaAtividadesPainel.length === 0) {
        mensagem.textContent = "Nenhuma solicitação disponível no momento.";
        return;
    }

    mensagem.textContent = "Atividades cadastradas pelos estudantes:";

    listaAtividadesPainel.forEach(function(atividade) {

        // Busca o estudante responsável pela atividade
        const estudante = estudantesCadastrados.find(function(aluno) {
        return String(aluno.id) === String(atividade.alunoId);
    });

        const cartao = document.createElement("div");
        cartao.classList.add("cartao-solicitacao");

        const nome = document.createElement("h3");
        nome.textContent = atividade.nome || "Atividade sem nome";

        const categoria = document.createElement("p");
        categoria.textContent = "Categoria: " + atividade.categoria;

        const tipo = document.createElement("p");
        tipo.textContent = "Tipo de atividade: " + atividade.tipoAtividade;

        const descricao = document.createElement("p");
        descricao.textContent = "Descrição: " + atividade.descricao;

        const horas = document.createElement("p");
        horas.textContent = "Horas solicitadas: " + atividade.horasSolicitadas;

        const inicio = document.createElement("p");
        inicio.textContent = "Data de início: " + atividade.dataInicio;

        const conclusao = document.createElement("p");
        conclusao.textContent = "Data de conclusão: " + atividade.dataConclusao;

        const status = document.createElement("p");
        status.textContent = "Status: " + atividade.status;

        cartao.appendChild(nome);
        // Exibe os dados do estudante
            const nomeEstudante = document.createElement("p");
            nomeEstudante.textContent = "Estudante: " +
                (estudante ? estudante.nome : "Não identificado");

            const matriculaEstudante = document.createElement("p");
            matriculaEstudante.textContent = "Matrícula: " +
                (estudante ? estudante.matricula : "Não informada");

            const cursoEstudante = document.createElement("p");
            cursoEstudante.textContent = "Curso: " +
                (estudante ? estudante.curso : "Não informado");

        cartao.appendChild(nomeEstudante);
        cartao.appendChild(matriculaEstudante);
        cartao.appendChild(cursoEstudante);
        cartao.appendChild(categoria);
        cartao.appendChild(tipo);
        cartao.appendChild(descricao);
        cartao.appendChild(horas);
        cartao.appendChild(inicio);
        cartao.appendChild(conclusao);
        cartao.appendChild(status);
        const validadas = document.createElement("p");
        validadas.textContent = "Horas validadas: " + atividade.horasValidadas;
        cartao.appendChild(validadas);
        const certificado = document.createElement("button");
        certificado.textContent = "Ver certificado";
        certificado.classList.add("botao-certificado");
        certificado.addEventListener("click", async () => {
            try { const resultado = await abrirCertificado(atividade.id); if (resultado === "Certificado não encontrado.") alert(resultado); }
            catch (erro) { alert("Não foi possível abrir o certificado."); }
        });
        cartao.appendChild(certificado);

        // Mostra a justificativa, se houver
        if (atividade.justificativa) {
            const justificativa = document.createElement("p");
            justificativa.textContent =
                "Justificativa da rejeição: " + atividade.justificativa;
            cartao.appendChild(justificativa);
        }

        // Botões disponíveis somente para atividades pendentes
        if (atividade.status === "pendente") {

            const botaoAprovar = document.createElement("button");
            botaoAprovar.textContent = "Aprovar";
            botaoAprovar.classList.add("botao-aprovar");

            const botaoRejeitar = document.createElement("button");
            botaoRejeitar.textContent = "Rejeitar";
            botaoRejeitar.classList.add("botao-rejeitar");

            // Ação de aprovação
            // Ação de aprovação
botaoAprovar.addEventListener("click", function() {

    abrirModalAvaliacao(atividade, "aprovar", function() {

        const horasValidadas = Number(modalHoras.value);

        // Verifica se o campo foi preenchido corretamente
        if (
            modalHoras.value.trim() === "" ||
            !Number.isFinite(horasValidadas) ||
            horasValidadas <= 0
        ) {
            modalErro.textContent =
                "Informe uma quantidade válida de horas.";
            return;
        }

        // Verifica o limite de horas solicitadas
        if (horasValidadas > Number(atividade.horasSolicitadas)) {

            modalErro.textContent =
                "As horas validadas não podem ultrapassar as horas solicitadas.";

            return;
        }

        // Registra a aprovação
        const resultado = avaliarAtividade(
            atividade.id,
            "aprovado",
            horasValidadas
        );

        // Exibe possíveis erros
        if (typeof resultado === "string") {
            modalErro.textContent = resultado;
            return;
        }

        // Fecha a janela de avaliação
        fecharModalAvaliacao();

        // Atualiza o painel
        listaAtividadesPainel = listarAtividades();
        atualizarIndicadores();
        exibirSolicitacoes();

        // Exibe a confirmação personalizada
        mostrarMensagem(
            "Atividade aprovada!",
            horasValidadas + " horas foram validadas com sucesso.",
            "✓"
        );

    });

});

            // Ação de rejeição
            // Ação de rejeição
botaoRejeitar.addEventListener("click", function() {

    abrirModalAvaliacao(atividade, "rejeitar", function() {

        const justificativa = modalJustificativa.value.trim();

        // Verifica se a justificativa foi preenchida
        if (justificativa === "") {

            modalErro.textContent =
                "A justificativa é obrigatória.";

            return;
        }

        // Registra a rejeição
        const resultado = avaliarAtividade(
            atividade.id,
            "reprovado",
            0
        );

        // Exibe possíveis erros
        if (typeof resultado === "string") {

            modalErro.textContent = resultado;
            return;
        }

        // Recupera a lista atualizada
        listaAtividadesPainel = listarAtividades();

        // Localiza a atividade rejeitada
        const atividadeRejeitada = listaAtividadesPainel.find(
            function(item) {
                return String(item.id) === String(atividade.id);
            }
        );

        // Registra a justificativa
        if (atividadeRejeitada) {

            atividadeRejeitada.justificativa = justificativa;

            localStorage.setItem(
                "atividades",
                JSON.stringify(listaAtividadesPainel)
            );
        }

        // Fecha a janela de avaliação
        fecharModalAvaliacao();

        // Atualiza o painel
        atualizarIndicadores();
        exibirSolicitacoes();

        // Exibe a confirmação personalizada
        mostrarMensagem(
            "Atividade rejeitada!",
            "A solicitação foi rejeitada e a justificativa foi registrada.",
            "✕"
        );

    });

});

            cartao.appendChild(botaoAprovar);
            cartao.appendChild(botaoRejeitar);
        }

        lista.appendChild(cartao);

    });
}

// Inicia o painel
atualizarIndicadores();
exibirSolicitacoes();
