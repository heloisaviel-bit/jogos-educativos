/* =========================================================
   Órgãos em Ação - Jogo educativo de Ciências
   Quiz sobre órgãos do corpo humano e suas funções.
   Autor: Heloisa - 8º ano A
   ========================================================= */

/* ---------------------------------------------------------
   1) BANCO DE PERGUNTAS
   Cada pergunta tem: texto, opções, índice da certa e explicação.
   A dificuldade aumenta aos poucos (das mais fáceis para as mais difíceis).
   --------------------------------------------------------- */
const perguntas = [
  {
    texto: "Qual órgão bombeia o sangue para todo o corpo?",
    opcoes: ["Pulmão", "Coração", "Estômago"],
    certa: 1,
    explicacao: "O coração é um músculo que bombeia o sangue para todo o corpo."
  },
  {
    texto: "Qual órgão usamos para respirar e trocar gases com o ar?",
    opcoes: ["Pulmão", "Fígado", "Rim"],
    certa: 0,
    explicacao: "Os pulmões captam o oxigênio do ar e eliminam o gás carbônico."
  },
  {
    texto: "Em qual órgão os alimentos começam a ser digeridos?",
    opcoes: ["Intestino", "Estômago", "Cérebro"],
    certa: 1,
    explicacao: "O estômago mistura os alimentos com sucos e começa a digestão."
  },
  {
    texto: "Qual órgão controla os pensamentos, os movimentos e as emoções?",
    opcoes: ["Cérebro", "Coração", "Pulmão"],
    certa: 0,
    explicacao: "O cérebro é o centro de comando do corpo: pensa, sente e coordena os movimentos."
  },
  {
    texto: "Qual órgão filtra o sangue e produz a urina?",
    opcoes: ["Fígado", "Rim", "Estômago"],
    certa: 1,
    explicacao: "Os rins filtram o sangue e ajudam a eliminar substâncias que sobram, formando a urina."
  },
  {
    texto: "Qual órgão ajuda a digerir gorduras e limpa o sangue de toxinas?",
    opcoes: ["Fígado", "Pulmão", "Coração"],
    certa: 0,
    explicacao: "O fígado produz a bile (que ajuda a digerir gorduras) e filtra toxinas do sangue."
  },
  {
    texto: "Onde os nutrientes dos alimentos são absorvidos pelo corpo?",
    opcoes: ["Intestino delgado", "Estômago", "Cérebro"],
    certa: 0,
    explicacao: "No intestino delgado, os nutrientes passam para o sangue e vão alimentar as células."
  },
  {
    texto: "Qual é a função principal dos ossos do esqueleto?",
    opcoes: [
      "Bombear o sangue",
      "Sustentar o corpo e proteger os órgãos",
      "Digerir os alimentos"
    ],
    certa: 1,
    explicacao: "Os ossos sustentam o corpo, protegem órgãos (como o cérebro e o coração) e ajudam no movimento."
  }
];

/* ---------------------------------------------------------
   2) ESTADO DO JOGO
   Guarda as informações que mudam durante a partida.
   --------------------------------------------------------- */
const estado = {
  rodadaAtual: 0,     // índice da pergunta atual (começa em 0)
  pontos: 0,          // pontos acumulados
  vidas: 3,           // vidas restantes
  maxVidas: 3,        // total de vidas no início
  tempoInicio: 0,     // momento em que o jogo começou
  respondeu: false    // se o jogador já respondeu a pergunta atual
};

const MAX_PONTOS = perguntas.length; // 1 ponto por acerto

/* ---------------------------------------------------------
   3) REFERÊNCIAS AOS ELEMENTOS DA TELA
   Pegamos os elementos do HTML para poder atualizá-los.
   --------------------------------------------------------- */
const elRodada = document.getElementById("info-rodada");
const elVidas = document.getElementById("info-vidas");
const elPontos = document.getElementById("info-pontos");
const elPergunta = document.getElementById("pergunta");
const elAreaRespostas = document.getElementById("area-respostas");
const elMensagem = document.getElementById("mensagem-feedback");
const elBotaoProxima = document.getElementById("botao-proxima");
const elTelaDesafio = document.getElementById("area-desafio");
const elTelaFim = document.getElementById("tela-fim");
const elTextoFim = document.getElementById("texto-fim");
const elBotaoReiniciar = document.getElementById("botao-reiniciar");

/* ---------------------------------------------------------
   4) FUNÇÕES DO JOGO
   --------------------------------------------------------- */

/** Atualiza o cabeçalho (rodada, vidas e pontos). */
function atualizarCabecalho() {
  elRodada.textContent = `Rodada ${estado.rodadaAtual + 1} de ${perguntas.length}`;
  elPontos.textContent = `Pontos: ${estado.pontos}`;

  // Desenha as vidas: cheias e perdidas
  elVidas.innerHTML = "";
  for (let i = 0; i < estado.maxVidas; i++) {
    const span = document.createElement("span");
    span.className = "vida" + (i < estado.vidas ? "" : " perdida");
    span.textContent = "❤";
    elVidas.appendChild(span);
  }
}

/** Mostra a pergunta da rodada atual na tela. */
function mostrarPergunta() {
  estado.respondeu = false;
  const perguntaAtual = perguntas[estado.rodadaAtual];

  // Texto da pergunta
  elPergunta.textContent = perguntaAtual.texto;

  // Limpa área de respostas e feedback
  elAreaRespostas.innerHTML = "";
  elMensagem.textContent = "";
  elMensagem.className = "";
  elBotaoProxima.classList.add("escondido");

  // Cria um botão para cada opção
  perguntaAtual.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.className = "botao-resposta";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => responder(indice, botao));
    elAreaRespostas.appendChild(botao);
  });

  atualizarCabecalho();
}

/** Trata a resposta do jogador. */
function responder(indiceEscolhido, botaoClicado) {
  if (estado.respondeu) return; // já respondeu, ignora cliques extras
  estado.respondeu = true;

  const perguntaAtual = perguntas[estado.rodadaAtual];
  const acertou = indiceEscolhido === perguntaAtual.certa;

  // Desativa todos os botões e marca certo/errado
  const botoes = elAreaRespostas.querySelectorAll(".botao-resposta");
  botoes.forEach((botao, indice) => {
    botao.disabled = true;
    if (indice === perguntaAtual.certa) botao.classList.add("certa");
    if (indice === indiceEscolhido && !acertou) botao.classList.add("errada");
  });

  // Atualiza pontos ou vidas e mostra feedback
  if (acertou) {
    estado.pontos++;
    elMensagem.textContent = "✔ Certo! " + perguntaAtual.explicacao;
    elMensagem.className = "acerto";
  } else {
    estado.vidas--;
    elMensagem.textContent = "✘ Errado. " + perguntaAtual.explicacao;
    elMensagem.className = "erro";
  }

  atualizarCabecalho();

  // Se acabaram as vidas, termina o jogo
  if (estado.vidas <= 0) {
    setTimeout(finalizarJogo, 1200);
    return;
  }

  // Se era a última pergunta, termina o jogo
  if (estado.rodadaAtual === perguntas.length - 1) {
    setTimeout(finalizarJogo, 1200);
    return;
  }

  // Senão, mostra o botão de próxima pergunta
  elBotaoProxima.classList.remove("escondido");
}

/** Avança para a próxima pergunta. */
function proximaPergunta() {
  estado.rodadaAtual++;
  mostrarPergunta();
}

/** Finaliza o jogo e mostra a tela de fim. */
function finalizarJogo() {
  const tempoEmMs = Date.now() - estado.tempoInicio;

  // Esconde o desafio e mostra a tela de fim
  elTelaDesafio.classList.add("escondido");
  elTelaFim.classList.remove("escondido");

  // Monta o texto final
  const acertouTodas = estado.pontos === perguntas.length;
  if (estado.vidas <= 0) {
    elTextoFim.textContent =
      `Você perdeu todas as vidas! Fez ${estado.pontos} de ${perguntas.length} pontos. ` +
      `Tente de novo para treinar mais o corpo humano!`;
  } else if (acertouTodas) {
    elTextoFim.textContent =
      `Parabéns! Você acertou tudo: ${estado.pontos} de ${perguntas.length} pontos! ` +
      `Você conhece bem os órgãos do corpo humano!`;
  } else {
    elTextoFim.textContent =
      `Você terminou com ${estado.pontos} de ${perguntas.length} pontos. ` +
      `Bom trabalho! Jogue de novo para melhorar.`;
  }

  // Avisa o portal que o jogo terminou
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: estado.pontos,
      maxScore: MAX_PONTOS,
      timeMs: tempoEmMs,
      detail: { jogo: "orgaos-em-acao" }
    },
    "*"
  );
}

/** Reinicia o jogo do zero. */
function reiniciarJogo() {
  estado.rodadaAtual = 0;
  estado.pontos = 0;
  estado.vidas = estado.maxVidas;
  estado.tempoInicio = Date.now();
  estado.respondeu = false;

  // Mostra o desafio e esconde a tela de fim
  elTelaFim.classList.add("escondido");
  elTelaDesafio.classList.remove("escondido");

  mostrarPergunta();
}

/* ---------------------------------------------------------
   5) COMUNICAÇÃO COM O PORTAL (contrato vrgame)
   --------------------------------------------------------- */

/** Avisa o portal que o jogo está pronto. */
function avisarPronto() {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
}

/** Envia a altura do documento para o portal ajustar o tamanho. */
function enviarAltura() {
  window.parent.postMessage(
    { type: "vrgame:resize", height: document.documentElement.scrollHeight },
    "*"
  );
}

/** Escuta mensagens do portal (tema e tela cheia). */
function escutarMensagensDoPortal() {
  window.addEventListener("message", (evento) => {
    const dados = evento.data;
    if (!dados || !dados.type) return;

    if (dados.type === "vrgame:theme") {
      // Aplica tema claro ou escuro conforme o portal pedir
      const tema = dados.theme; // "light" ou "dark"
      if (tema === "dark") {
        document.body.classList.add("tema-escuro");
      } else {
        document.body.classList.remove("tema-escuro");
      }
    }

    if (dados.type === "vrgame:fullscreen") {
      // Pede tela cheia (o navegador pode bloquear; usamos com cuidado)
      if (dados.fullscreen && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!dados.fullscreen && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  });
}

/* ---------------------------------------------------------
   6) INICIALIZAÇÃO
   --------------------------------------------------------- */

/** Prepara tudo quando o jogo carrega. */
function iniciar() {
  estado.tempoInicio = Date.now();
  mostrarPergunta();

  // Liga o botão de próxima pergunta
  elBotaoProxima.addEventListener("click", proximaPergunta);

  // Liga o botão de reiniciar
  elBotaoReiniciar.addEventListener("click", reiniciarJogo);

  // Comunicação com o portal
  escutarMensagensDoPortal();
  avisarPronto();
  enviarAltura();

  // Avisa o portal quando a tela mudar de tamanho
  window.addEventListener("resize", enviarAltura);
  // Também avisa quando o conteúdo mudar (ex.: ao mostrar a próxima pergunta)
  const observador = new MutationObserver(enviarAltura);
  observador.observe(document.body, { childList: true, subtree: true, attributes: true });
}

// Começa quando o HTML terminar de carregar
document.addEventListener("DOMContentLoaded", iniciar);