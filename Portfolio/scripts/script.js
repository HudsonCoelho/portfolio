const NOME = "Hudson Coelho";

let tituloProfissional = "Analista e Desenvolvedor de Sistemas";

let minhaBio =
    "Sou um Desenvolvedor Fullstack apaixonado por criar soluções digitais completas e inteligentes. Com domínio em Python, Flask, JavaScript, Node.js, Bancos de Dados e integração de Inteligência Artificial (RAG), busco sempre unir arquitetura sólida e design focado no usuário para entregar sistemas de alto impacto.";

let minhaNarrativa =
    "Comecei a programar como um jovem ninja curioso: cada desafio era uma missão que me ensinava algo novo. Hoje, uso minha disciplina em análise de sistemas e meu foco em design para construir soluções que ajudam pessoas reais, como se cada projeto fosse uma vila a proteger."
    + " Meu objetivo é transformar ideias em experiências que surpreendam e conectem, mantendo sempre a determinação de evoluir e a vontade de aprender mais a cada passo.";

let dataFormaturaTexto = "Data da formatura: 31/12/2026";
const DATA_FORMATURA = new Date(2026, 11, 31, 23, 59, 59);

// ───────────────── QUIZ ─────────────────

const btnVisual = document.getElementById("btn-visual");
const btnLogica = document.getElementById("btn-logica");
const btnHyuga = document.getElementById("btn-hyuga");
const btnUzumaki = document.getElementById("btn-uzumaki");
const resultadoQuiz = document.getElementById("resultado-quiz");
const botaoMudaTexto = document.getElementById("mudaTexto");
const inputNome = document.getElementById("nome");
const botaoEnviar = document.getElementById("enviar");
const caixa = document.getElementById("caixa");
const btnStartCrono = document.getElementById("btnStartCrono");
const btnPauseCrono = document.getElementById("btnPauseCrono");
const btnResetCrono = document.getElementById("btnResetCrono");
const cronometroDisplay = document.getElementById("cronometroDisplay");

// ───────────────── SKILLS ─────────────────

let minhasSkills = [
    { emoji: "🐍", label: "Python", chakra: "jutsu-fuuton" },
    { emoji: "🌐", label: "Desenvolvimento Web/Fullstack", chakra: "jutsu-suiton" },
    { emoji: "⚡", label: "JavaScript", chakra: "jutsu-raito" },
    { emoji: "⚛️", label: "React", chakra: "jutsu-katon" },
    { emoji: "🟢", label: "Node.js", chakra: "jutsu-fuuton" },
    { emoji: "💾", label: "Banco de Dados", chakra: "jutsu-doton" },
    { emoji: "🌿", label: "Git", chakra: "jutsu-doton" },
    { emoji: "🎨", label: "Design focado no usuário", chakra: "jutsu-katon" },
    { emoji: "🤖", label: "Inteligência Artificial (RAG)", chakra: "jutsu-raito" },
];

// ───────────────── PROJETOS ─────────────────

let projetos = [
    {
        nome: "MiauCare IA",
        rank: "Rank S",
        status: "Concluída",
        imagens: [
            "img/projetos/miaucare1.webp",
            "img/projetos/miaucare2.webp",
            "img/projetos/miaucare3.webp",
            "img/projetos/miaucare4.webp",
            "img/projetos/miaucare5.webp",
            "img/projetos/miaucare6.webp",
            "img/projetos/miaucare7.webp",
        ],

        tecnologias: [
            "Python",
            "Flask",
            "Google Gemini AI",
            "SQLite (FTS5/RAG)",
            "Docker",
            "HTML/CSS/JavaScript",
        ],

        conhecimentosAplicados: [
            "Inteligência Artificial (RAG)",
            "Motor Clínico Determinístico",
            "Segurança Web (CSRF/Rate Limiting)",
            "Conformidade LGPD",
        ],

        descricao:
            "Sistema inteligente de saúde e nutrição felina com Chatbot Veterinário embasado via RAG local (SQLite FTS5/BM25), prontuário digital, cartão de vacinas e gestão de exames em PDF.",
        linkDeploy: "https://miaucareia.onrender.com",
        linkGithub: "https://github.com/HudsonCoelho/MiauCareIA",
    },

    {
        nome: "Operação Loja Digital — Estilo Único ERP / PDV",
        rank: "Jounin",
        status: "Concluída",
        imagens: [
            "img/projetos/loja-digital1.webp",
            "img/projetos/loja-digital2.webp",
            "img/projetos/loja-digital3.webp",
            "img/projetos/loja-digital4.webp",
            "img/projetos/loja-digital5.webp",
            "img/projetos/loja-digital6.webp",
            "img/projetos/loja-digital7.webp",
            "img/projetos/loja-digital8.webp",
        ],

        tecnologias: [
            "Python",
            "Flask",
            "Waitress (WSGI)",
            "SQLite (Online Backup)",
            "JavaScript (SPA Offline)",
            "HTML/CSS",
        ],

        conhecimentosAplicados: [
            "Sistema ERP & Frente de Caixa (PDV)",
            "Estoque por Grade (Cor/Tamanho) & Vale-Troca",
            "Operação 100% Offline em Rede Local (Wi-Fi)",
            "Backups Automáticos & Relatórios (Curva ABC)",
        ],

        descricao:
            "Sistema completo de gestão comercial e frente de caixa (PDV) para a loja Estilo Único. Inclui leitor de código de barras, múltiplos pagamentos, gestão de turno/caixa, emissão de cupom, relatórios com curva ABC e rotinas de backup automático.",
        linkGithub: "https://github.com/HudsonCoelho/loja_digital",
    },

    {
        nome: "Missão de Estoque",
        rank: "Chuunin",
        status: "Concluída",
        imagens: [
            "img/projetos/estoque1.webp",
            "img/projetos/estoque2.webp",
            "img/projetos/estoque3.webp",
            "img/projetos/estoque4.webp",
            "img/projetos/estoque5.webp",
        ],

        tecnologias: ["HTML/CSS/JavaScript", "Node.js", "Express", "MySQL"],

        conhecimentosAplicados: [
            "Desenvolvimento Web",
            "Banco de Dados",
            "Design focado no usuário",
        ],

        descricao:
            "Gerenciar um sistema de estoque online para a vila, garantindo suprimentos, controle de entradas/saídas e logs seguros.",
        linkGithub: "https://github.com/HudsonCoelho/estoque-web",
    },

    {
        nome: "Patrulha de Estacionamento",
        rank: "Genin",
        status: "Concluída",
        imagens: [
            "img/projetos/estacionamento1.webp",
            "img/projetos/estacionamento2.webp",
            "img/projetos/estacionamento3.webp",
            "img/projetos/estacionamento4.webp",
            "img/projetos/estacionamento5.webp",
            "img/projetos/estacionamento6.webp",
            "img/projetos/estacionamento7.webp",
        ],

        tecnologias: ["Python", "Tkinter", "SQLite"],

        conhecimentosAplicados: ["POO", "Desenvolvimento Desktop"],

        descricao:
            "Criar um sistema desktop para controlar locais de estacionamento, fluxo de veículos e otimizar as rotas dos shinobi.",
    },

    {
        nome: "Operação FarmaFácil",
        rank: "Genin",
        status: "Concluída",
        imagens: [
            "img/projetos/farmafacil1.webp",
            "img/projetos/farmafacil2.webp",
            "img/projetos/farmafacil3.webp",
            "img/projetos/farmafacil4.webp",
            "img/projetos/farmafacil5.webp",
            "img/projetos/farmafacil6.webp",
        ],

        tecnologias: ["HTML/CSS/JavaScript"],

        conhecimentosAplicados: ["Desenvolvimento Web", "Design Responsivo", "Manipulação de DOM"],

        descricao:
            "Desenvolver um portal farmacêutico estático completo com 9 páginas integradas (cadastro, login, estoques, telemedicina e acompanhamento de pedidos).",
        linkGithub: "https://github.com/HudsonCoelho/Farma-Facil",
    },
];

function mostrarTexto(id, texto) {
    const el = document.getElementById(id);
    if (el) el.innerText = texto;
}

// Pegar data atual
function pegarDataAtual() {
    return new Date();
}

function carregarInformacoes() {
    mostrarTexto("meuNome", NOME);
    mostrarTexto("tituloProfissional", tituloProfissional);
    mostrarTexto("anoAtualFooter", pegarDataAtual().getFullYear());

    atualizarDatabookCard();
}

// ───────────────── DATABOOK NINJA CARD ─────────────────

const ninjaStats = {
    ninjutsu: 4.6, // Lógica & Back-End
    speed: 4.2,    // Velocidade de entrega / Git
    taijutsu: 4.0,  // Habilidades de design / Front-End
    genjutsu: 3.8,  // Experiência do usuário (UI/UX)
    stamina: 4.5    // Banco de dados & Infraestrutura
};

function calcularCoordenadasRadar(stats) {
    const cx = 100;
    const cy = 100;
    const rMax = 75; // Raio máximo do pentágono nível 4

    // Fórmulas para calcular os pontos de um pentágono regular em SVG
    const rNin = (stats.ninjutsu / 5) * rMax;
    const rSpe = (stats.speed / 5) * rMax;
    const rTai = (stats.taijutsu / 5) * rMax;
    const rGen = (stats.genjutsu / 5) * rMax;
    const rSta = (stats.stamina / 5) * rMax;

    const p1 = { x: cx, y: cy - rNin };
    const p2 = { x: cx + rSpe * Math.cos(-Math.PI / 10), y: cy + rSpe * Math.sin(-Math.PI / 10) };
    const p3 = { x: cx + rTai * Math.cos(3 * Math.PI / 10), y: cy + rTai * Math.sin(3 * Math.PI / 10) };
    const p4 = { x: cx - rGen * Math.cos(3 * Math.PI / 10), y: cy + rGen * Math.sin(3 * Math.PI / 10) }; // Espelhado à esquerda
    const p5 = { x: cx - rSta * Math.cos(-Math.PI / 10), y: cy + rSta * Math.sin(-Math.PI / 10) }; // Espelhado à esquerda

    return `${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)} ${p4.x.toFixed(1)},${p4.y.toFixed(1)} ${p5.x.toFixed(1)},${p5.y.toFixed(1)}`;
}

function atualizarDatabookCard() {
    // 1. Renderizar o radar de habilidades dinamicamente
    const radarPoly = document.getElementById("radar-value-poly");
    if (radarPoly) {
        const pointsString = calcularCoordenadasRadar(ninjaStats);
        radarPoly.setAttribute("points", pointsString);
    }

    // 2. Preencher a tabela de missões dinamicamente
    let sRank = 0;
    let aRank = 0; // Jounin
    let bRank = 0; // Chuunin
    let cRank = 0; // Genin
    let dRank = typeof minhasSkills !== "undefined" ? minhasSkills.length : 0; // Skills totais

    if (typeof projetos !== "undefined") {
        projetos.forEach(projeto => {
            if (projeto.status === "Concluída") {
                if (projeto.rank === "Rank S" || projeto.rank === "Kage") {
                    sRank++;
                } else if (projeto.rank === "Jounin") {
                    aRank++;
                } else if (projeto.rank === "Chuunin") {
                    bRank++;
                } else if (projeto.rank === "Genin") {
                    cRank++;
                }
            }
        });
    }

    mostrarTexto("m-s-count", sRank);
    mostrarTexto("m-a-count", aRank);
    mostrarTexto("m-b-count", bRank);
    mostrarTexto("m-c-count", cRank);
    mostrarTexto("m-d-count", dRank);
}

const quizScores = {
    uchiha: 0,
    senju: 0,
    hyuga: 0,
    uzumaki: 0,
};

function calcularTempoRestante() {
    const agora = pegarDataAtual();

    if (agora >= DATA_FORMATURA) {
        return { concluido: true, anos: 0, meses: 0, dias: 0, segundos: 0 };
    }

    let anos = DATA_FORMATURA.getFullYear() - agora.getFullYear();
    let meses = DATA_FORMATURA.getMonth() - agora.getMonth();
    let dias = DATA_FORMATURA.getDate() - agora.getDate();
    let segundos = 59 - agora.getSeconds();

    if (dias < 0) {
        meses -= 1;
        const ultimoDiaMesAnterior = new Date(
            DATA_FORMATURA.getFullYear(),
            DATA_FORMATURA.getMonth(),
            0
        ).getDate();
        dias += ultimoDiaMesAnterior;
    }

    if (meses < 0) {
        anos -= 1;
        meses += 12;
    }

    return {
        concluido: false,
        anos,
        meses,
        dias,
        segundos,
    };
}

function gerarTextoFormatura() {
    const tempo = calcularTempoRestante();

    if (tempo.concluido) {
        return "🎓 Missão cumprida: Formatura concluída!";
    }

    const partes = [];

    if (tempo.anos > 0) {
        partes.push(tempo.anos === 1 ? `${tempo.anos} ano` : `${tempo.anos} anos`);
    }

    if (tempo.meses > 0) {
        partes.push(tempo.meses === 1 ? `${tempo.meses} mês` : `${tempo.meses} meses`);
    }

    if (tempo.dias > 0) {
        partes.push(tempo.dias === 1 ? `${tempo.dias} dia` : `${tempo.dias} dias`);
    }

    partes.push(`${tempo.segundos} ${tempo.segundos === 1 ? "segundo" : "segundos"}`);

    if (partes.length === 1) {
        return `Tempo restante para formatura: ${partes[0]}`;
    }

    const ultimaParte = partes.pop();
    return `Tempo restante para formatura: ${partes.join(", ")} e ${ultimaParte}`;
}

function atualizarTempo() {
    const textoCompleto = `${minhaBio}\n\n${dataFormaturaTexto}\n${gerarTextoFormatura()}\n\nMinha Jornada Ninja\n${minhaNarrativa}`;
    mostrarTexto("textoBioCompleto", textoCompleto);
}

function estilizarResultadoQuiz() {
    resultadoQuiz.style.backgroundColor = "rgba(255, 140, 0, 0.14)";
    resultadoQuiz.style.border = "1px solid rgba(255, 140, 0, 0.45)";
    resultadoQuiz.style.padding = "18px 20px";
    resultadoQuiz.style.borderRadius = "12px";
    resultadoQuiz.style.marginTop = "16px";
    resultadoQuiz.style.color = "#fff";
}

const perfisQuiz = {
    uchiha: {
        titulo: "🔴 Seu Clã: Uchiha (Front-End & UI/UX — Criatividade Visual)",
        descricao:
            "Com o poder visual do Sharingan, você domina interfaces reativas, animações fluidas e experiências visuais que hipnotizam o usuário.",
        jutsuAssinatura: "Katon: Componentização Suprema & Design Responsivo",
    },
    senju: {
        titulo: "🌳 Seu Clã: Senju (Back-End & Arquitetura — Força e Lógica)",
        descricao:
            "Assim como Hashirama ergueu a Vila da Folha, você constrói a fundação robusta dos sistemas: APIs seguras, regras de negócio sólidas e bancos de dados escaláveis.",
        jutsuAssinatura: "Mokuton: Arquitetura de Sistemas & SQL Avançado",
    },
    hyuga: {
        titulo: "👁️ Seu Clã: Hyuga (QA, Segurança & Testes — Precisão Absoluta)",
        descricao:
            "Nenhum ponto cego escapa ao seu Byakugan! Você enxerga falhas ocultas no fluxo de dados, protege a aplicação e garante qualidade impecável em produção.",
        jutsuAssinatura: "Punho Gentil: Debugging Cirúrgico & Testes Automatizados",
    },
    uzumaki: {
        titulo: "⚡ Seu Clã: Uzumaki (Fullstack, IA & DevOps — Energia Disruptiva)",
        descricao:
            "Com reservas inesgotáveis de chakra e criatividade, você integra Inteligência Artificial (RAG), containers e automação para resolver problemas complexos.",
        jutsuAssinatura: "Rasengan: Integração de IA, Docker & Deploy Contínuo",
    },
};

const perguntasQuiz = [
    {
        pergunta: "1. Qual é o seu foco principal ao iniciar um novo projeto?",
        opcoes: {
            uchiha: "🎨 Interfaces criativas, animações e design impecável",
            senju: "⚙️ Arquitetura sólida, regras de negócio e banco de dados",
            hyuga: "👁️ Validação rigorosa, testes e código à prova de falhas",
            uzumaki: "⚡ Automação, IA, deploy rápido e soluções disruptivas",
        },
    },
    {
        pergunta: "2. Um bug crítico surge em produção! Qual é o seu Jutsu imediato?",
        opcoes: {
            uchiha: "🎨 Inspeciono o DOM/CSS e protejo a experiência visual do usuário",
            senju: "⚙️ Rastreio logs do servidor e queries SQL até eliminar a causa raiz",
            hyuga: "👁️ Ativo o Byakugan no debugger e crio testes para blindar o sistema",
            uzumaki: "⚡ Isolo o container, aplico um hotfix ágil e automatizo o monitoramento",
        },
    },
    {
        pergunta: "3. Qual equipamento ninja jamais pode faltar no seu arsenal?",
        opcoes: {
            uchiha: "🎨 CSS moderno, animações interativas e bibliotecas de UI",
            senju: "⚙️ Python, Flask/Node.js, APIs REST e SQLite/PostgreSQL",
            hyuga: "👁️ Suíte de testes, validação CSRF/Rate-Limiting e código limpo",
            uzumaki: "⚡ Inteligência Artificial (RAG/Gemini), Docker e Deploy em Cloud",
        },
    },
];

let indicePerguntaQuiz = 0;

function renderizarPerguntaQuiz() {
    const stepBadge = document.getElementById("quiz-progresso-texto");
    const barraFill = document.getElementById("quiz-barra-preenchida");
    const perguntaTitulo = document.getElementById("quiz-pergunta-titulo");
    const opcoesContainer = document.getElementById("quiz-opcoes");

    const dadosPergunta = perguntasQuiz[indicePerguntaQuiz];
    if (!dadosPergunta) return;

    if (stepBadge) {
        stepBadge.textContent = `Pergunta ${indicePerguntaQuiz + 1} de ${perguntasQuiz.length}`;
    }
    if (barraFill) {
        const pct = ((indicePerguntaQuiz + 1) / perguntasQuiz.length) * 100;
        barraFill.style.width = `${pct}%`;
    }
    if (perguntaTitulo) {
        perguntaTitulo.textContent = dadosPergunta.pergunta;
        perguntaTitulo.style.display = "block";
    }
    if (opcoesContainer) {
        opcoesContainer.style.display = "grid";
    }

    if (btnVisual) btnVisual.textContent = dadosPergunta.opcoes.uchiha;
    if (btnLogica) btnLogica.textContent = dadosPergunta.opcoes.senju;
    if (btnHyuga) btnHyuga.textContent = dadosPergunta.opcoes.hyuga;
    if (btnUzumaki) btnUzumaki.textContent = dadosPergunta.opcoes.uzumaki;
}

function finalizarQuiz(ultimoClanEscolhido) {
    if (!resultadoQuiz) return;

    const stepBadge = document.getElementById("quiz-progresso-texto");
    const perguntaTitulo = document.getElementById("quiz-pergunta-titulo");
    const opcoesContainer = document.getElementById("quiz-opcoes");

    const maiorPontuacao = Math.max(...Object.values(quizScores));
    const empatados = Object.keys(quizScores).filter(
        (clan) => quizScores[clan] === maiorPontuacao
    );

    const clanVencedor = empatados.includes(ultimoClanEscolhido)
        ? ultimoClanEscolhido
        : empatados[0];

    const perfil = perfisQuiz[clanVencedor];
    if (!perfil) return;

    if (stepBadge) stepBadge.textContent = "✅ Exame Concluído!";
    if (perguntaTitulo) perguntaTitulo.style.display = "none";
    if (opcoesContainer) opcoesContainer.style.display = "none";

    resultadoQuiz.innerHTML = `
        <div class="quiz-resultado-card">
            <strong class="quiz-resultado-titulo">${perfil.titulo}</strong>
            <p class="quiz-resultado-desc">${perfil.descricao}</p>
            <p class="quiz-resultado-jutsu">📜 <strong>Jutsu Assinatura:</strong> ${perfil.jutsuAssinatura}</p>
            <button type="button" id="btnRefazerQuiz" class="btn-refazer-quiz">🔄 Refazer Exame de Clã</button>
        </div>
    `;

    estilizarResultadoQuiz();

    const btnRefazer = document.getElementById("btnRefazerQuiz");
    if (btnRefazer) {
        btnRefazer.addEventListener("click", reiniciarQuiz);
    }
}

function selecionarClanQuiz(clanSelecionado) {
    quizScores[clanSelecionado] = (quizScores[clanSelecionado] || 0) + 1;

    if (indicePerguntaQuiz < perguntasQuiz.length - 1) {
        indicePerguntaQuiz += 1;
        renderizarPerguntaQuiz();
    } else {
        finalizarQuiz(clanSelecionado);
    }
}

function reiniciarQuiz() {
    Object.keys(quizScores).forEach((clan) => {
        quizScores[clan] = 0;
    });
    indicePerguntaQuiz = 0;
    if (resultadoQuiz) {
        resultadoQuiz.innerHTML = "";
        resultadoQuiz.removeAttribute("style");
    }
    renderizarPerguntaQuiz();
}

if (btnVisual) {
    btnVisual.addEventListener("click", () => selecionarClanQuiz("uchiha"));
}

if (btnLogica) {
    btnLogica.addEventListener("click", () => selecionarClanQuiz("senju"));
}

if (btnHyuga) {
    btnHyuga.addEventListener("click", () => selecionarClanQuiz("hyuga"));
}

if (btnUzumaki) {
    btnUzumaki.addEventListener("click", () => selecionarClanQuiz("uzumaki"));
}

const dicasShinobi = [
    "🔥 'Código limpo é como um jutsu bem executado: rápido, preciso e sem desperdício de chakra!'",
    "⚡ 'Não importa quantos bugs apareçam no caminho, nunca voltar atrás na minha palavra é o meu jeito ninja de programar!'",
    "🌿 'Um bom banco de dados é a fundação da vila: protege a informação e sustenta todas as missões.'",
    "🌀 'A verdadeira maestria Fullstack une a velocidade do Raio no Front-End com a solidez da Terra no Back-End.'",
];
let indiceDicaAtual = 0;

if (botaoMudaTexto) {
    botaoMudaTexto.addEventListener("click", function () {
        if (!caixa) return;
        caixa.innerText = dicasShinobi[indiceDicaAtual];
        caixa.style.backgroundColor = "rgba(255, 140, 0, 0.22)";
        caixa.style.borderColor = "rgba(255, 140, 0, 0.5)";
        indiceDicaAtual = (indiceDicaAtual + 1) % dicasShinobi.length;
    });
}

function enviarSaudacao() {
    if (!inputNome || !caixa) return;
    const texto = inputNome.value.trim();

    if (texto === "") {
        caixa.innerText = "⚠️ Digite seu nome ou mensagem antes de registrar no mural!";
        caixa.style.backgroundColor = "rgba(184, 134, 11, 0.35)";
        return;
    }

    caixa.innerText = `🍥 Olá, ${texto}! Sua presença foi registrada no Livro Bingo de aliados de Konoha!`;
    caixa.style.backgroundColor = "rgba(60, 138, 198, 0.3)";
    inputNome.value = "";
}

const btnWhatsappContato = document.getElementById("btnWhatsappContato");
if (btnWhatsappContato) {
    btnWhatsappContato.addEventListener("click", () => {
        const texto = inputNome ? inputNome.value.trim() : "";
        const msg = texto
            ? `Olá Hudson! Aqui é ${texto}, vi seu Portfólio Ninja e gostaria de conversar!`
            : "Olá Hudson! Vi seu Portfólio Ninja e gostaria de conversar!";
        const url = `https://wa.me/5537999538632?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    });
}

if (botaoEnviar) {
    botaoEnviar.addEventListener("click", enviarSaudacao);
}

if (inputNome) {
    inputNome.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            enviarSaudacao();
        }
    });
}

const paragrafos = document.querySelectorAll(".paragrafo");
let contadorParagrafo3 = 0;
let cronometroInterval = null;
let segundosCronometro = 0;

function formatarCronometro(totalSegundos) {
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;
    return [horas, minutos, segundos]
        .map((valor) => String(valor).padStart(2, "0"))
        .join(":");
}

function atualizarDisplayCronometro() {
    if (cronometroDisplay) {
        cronometroDisplay.innerText = formatarCronometro(segundosCronometro);
    }
}

function iniciarCronometro() {
    if (cronometroInterval) return;
    cronometroInterval = setInterval(() => {
        segundosCronometro += 1;
        atualizarDisplayCronometro();
    }, 1000);
}

function pausarCronometro() {
    if (cronometroInterval) {
        clearInterval(cronometroInterval);
        cronometroInterval = null;
    }
}

function reiniciarCronometro() {
    pausarCronometro();
    segundosCronometro = 0;
    atualizarDisplayCronometro();
}

if (btnStartCrono) {
    btnStartCrono.addEventListener("click", iniciarCronometro);
}

if (btnPauseCrono) {
    btnPauseCrono.addEventListener("click", pausarCronometro);
}

if (btnResetCrono) {
    btnResetCrono.addEventListener("click", reiniciarCronometro);
}

paragrafos.forEach((paragrafo, index) => {
    const ativarParagrafo = () => {
        paragrafos.forEach((item) => item.classList.remove("ativo"));
        paragrafo.classList.add("ativo");

        if (index === 0) {
            paragrafo.innerText = "⚡ Status de Chakra: Chakra em alerta!";
            paragrafo.style.backgroundColor = "rgba(255, 102, 0, 0.35)";
        } else if (index === 1) {
            paragrafo.innerText = "📜 Ativado: missão aceita!";
            paragrafo.style.color = "#fff";
            paragrafo.style.backgroundColor = "rgba(60, 138, 198, 0.35)";
        } else if (index === 2) {
            contadorParagrafo3 += 1;
            const sufixo = contadorParagrafo3 === 1 ? "vez" : "vezes";
            paragrafo.innerText = `🎯 Contador Cliques: Clicado ${contadorParagrafo3} ${sufixo}.`;
            paragrafo.style.backgroundColor = "rgba(102, 0, 255, 0.25)";
        }
    };

    paragrafo.addEventListener("click", ativarParagrafo);
    paragrafo.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            ativarParagrafo();
        }
    });
});

function criarSkill(skill) {
    // Suporte a objetos estruturados (novo) ou strings simples (retrocompat)
    let emoji = "📜";
    let label = skill;
    let chakraClass = "";

    if (typeof skill === "object" && skill !== null) {
        emoji = skill.emoji || "📜";
        label = skill.label || "";
        chakraClass = skill.chakra || "";
    }

    let elemento = document.createElement("div");
    elemento.className = `jutsu-badge ${chakraClass}`;
    elemento.innerHTML = `<span class="jutsu-emoji">${emoji}</span><span class="jutsu-label">${label}</span>`;
    return elemento;
}

function mostrarSkills(lista) {
    const container = document.getElementById("minhasSkills");
    if (!container) return;

    container.innerHTML = "";

    lista.forEach((skill) => {
        const skillElemento = criarSkill(skill);
        container.appendChild(skillElemento);
    });
}

function configurarFiltroSkills() {
    const botoesLegenda = document.querySelectorAll(".skills-legenda .legenda-item");
    if (!botoesLegenda.length) return;

    botoesLegenda.forEach((botao) => {
        botao.addEventListener("click", () => {
            botoesLegenda.forEach((b) => b.classList.remove("ativo"));
            botao.classList.add("ativo");

            const chakraFiltro = botao.getAttribute("data-chakra");
            if (!chakraFiltro || chakraFiltro === "todos") {
                mostrarSkills(minhasSkills);
            } else {
                const filtradas = minhasSkills.filter((s) => s.chakra === chakraFiltro);
                mostrarSkills(filtradas);
            }
        });
    });
}

const estadoLightbox = {
    imagens: [],
    titulo: "",
    indice: 0,
};

function atualizarSlideLightbox() {
    const imgEl = document.getElementById("projetoLightboxImg");
    const captionEl = document.getElementById("projetoLightboxCaption");
    const counterEl = document.getElementById("projetoLightboxCounter");
    const btnPrev = document.getElementById("projetoLightboxPrev");
    const btnNext = document.getElementById("projetoLightboxNext");
    const thumbsContainer = document.getElementById("projetoLightboxThumbs");

    const total = estadoLightbox.imagens.length;
    if (!total || !imgEl) return;

    const srcAtual = estadoLightbox.imagens[estadoLightbox.indice];
    imgEl.src = srcAtual;
    imgEl.alt = `${estadoLightbox.titulo} — Imagem ${estadoLightbox.indice + 1} de ${total}`;

    if (captionEl) captionEl.textContent = estadoLightbox.titulo;
    if (counterEl) {
        counterEl.textContent = total > 1 ? `${estadoLightbox.indice + 1} / ${total}` : "";
        counterEl.style.display = total > 1 ? "inline-block" : "none";
    }
    if (btnPrev) btnPrev.style.display = total > 1 ? "flex" : "none";
    if (btnNext) btnNext.style.display = total > 1 ? "flex" : "none";

    if (thumbsContainer) {
        thumbsContainer.textContent = "";
        thumbsContainer.style.display = total > 1 ? "flex" : "none";

        if (total > 1) {
            estadoLightbox.imagens.forEach((src, i) => {
                const thumbBtn = document.createElement("button");
                thumbBtn.type = "button";
                thumbBtn.className =
                    i === estadoLightbox.indice
                        ? "lightbox-thumb-btn ativo"
                        : "lightbox-thumb-btn";
                thumbBtn.setAttribute("aria-label", `Ver imagem ${i + 1}`);

                const thumbImg = document.createElement("img");
                thumbImg.src = src;
                thumbImg.alt = "";
                thumbBtn.appendChild(thumbImg);

                thumbBtn.addEventListener("click", () => {
                    estadoLightbox.indice = i;
                    atualizarSlideLightbox();
                });

                thumbsContainer.appendChild(thumbBtn);
            });
        }
    }
}

function navegarLightbox(direcao) {
    const total = estadoLightbox.imagens.length;
    if (total <= 1) return;
    estadoLightbox.indice = (estadoLightbox.indice + direcao + total) % total;
    atualizarSlideLightbox();
}

function abrirLightboxProjeto(imagens, titulo, indiceInicial = 0) {
    const lista = Array.isArray(imagens) ? imagens : [imagens];
    if (!lista.length) return;

    estadoLightbox.imagens = lista;
    estadoLightbox.titulo = titulo;
    estadoLightbox.indice = indiceInicial;

    let overlay = document.getElementById("projetoLightbox");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "projetoLightbox";
        overlay.className = "projeto-lightbox";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");

        const content = document.createElement("div");
        content.className = "projeto-lightbox-content";

        const btnClose = document.createElement("button");
        btnClose.type = "button";
        btnClose.className = "projeto-lightbox-close";
        btnClose.setAttribute("aria-label", "Fechar pré-visualização");
        btnClose.textContent = "✕";

        const stage = document.createElement("div");
        stage.className = "projeto-lightbox-stage";

        const btnPrev = document.createElement("button");
        btnPrev.type = "button";
        btnPrev.id = "projetoLightboxPrev";
        btnPrev.className = "projeto-lightbox-nav nav-prev";
        btnPrev.setAttribute("aria-label", "Imagem anterior");
        btnPrev.textContent = "❮";

        const img = document.createElement("img");
        img.id = "projetoLightboxImg";

        const btnNext = document.createElement("button");
        btnNext.type = "button";
        btnNext.id = "projetoLightboxNext";
        btnNext.className = "projeto-lightbox-nav nav-next";
        btnNext.setAttribute("aria-label", "Próxima imagem");
        btnNext.textContent = "❯";

        stage.appendChild(btnPrev);
        stage.appendChild(img);
        stage.appendChild(btnNext);

        const metaRow = document.createElement("div");
        metaRow.className = "projeto-lightbox-meta";

        const caption = document.createElement("p");
        caption.id = "projetoLightboxCaption";
        caption.className = "projeto-lightbox-caption";

        const counter = document.createElement("span");
        counter.id = "projetoLightboxCounter";
        counter.className = "projeto-lightbox-counter";

        metaRow.appendChild(caption);
        metaRow.appendChild(counter);

        const thumbs = document.createElement("div");
        thumbs.id = "projetoLightboxThumbs";
        thumbs.className = "projeto-lightbox-thumbs";

        content.appendChild(btnClose);
        content.appendChild(stage);
        content.appendChild(metaRow);
        content.appendChild(thumbs);
        overlay.appendChild(content);
        document.body.appendChild(overlay);

        const fechar = () => overlay.classList.remove("aberto");
        btnClose.addEventListener("click", fechar);
        btnPrev.addEventListener("click", () => navegarLightbox(-1));
        btnNext.addEventListener("click", () => navegarLightbox(1));

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) fechar();
        });

        let touchStartX = 0;
        stage.addEventListener(
            "touchstart",
            (e) => {
                touchStartX = e.changedTouches[0].clientX;
            },
            { passive: true }
        );
        stage.addEventListener(
            "touchend",
            (e) => {
                const deltaX = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 40) {
                    navegarLightbox(deltaX < 0 ? 1 : -1);
                }
            },
            { passive: true }
        );

        document.addEventListener("keydown", (e) => {
            if (!overlay.classList.contains("aberto")) return;
            if (e.key === "Escape") fechar();
            else if (e.key === "ArrowLeft") navegarLightbox(-1);
            else if (e.key === "ArrowRight") navegarLightbox(1);
        });
    }

    atualizarSlideLightbox();
    overlay.classList.add("aberto");
}

function criarCardProjeto(projeto) {
    let card = document.createElement("div");
    card.className = "missao-card";

    let statusClass = projeto.status
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/\s+/g, "-");

    let rankClass =
        projeto.rank === "Rank S" || projeto.rank === "Kage" ? "badge-rank-s" : "";

    let linksHtml = "";
    if (projeto.linkDeploy || projeto.linkGithub) {
        linksHtml = `
            <div class="missao-links">
                ${
                    projeto.linkDeploy
                        ? `<a href="${projeto.linkDeploy}" target="_blank" rel="noopener noreferrer" class="btn-missao btn-missao-deploy">🌐 Acessar Projeto</a>`
                        : ""
                }
                ${
                    projeto.linkGithub
                        ? `<a href="${projeto.linkGithub}" target="_blank" rel="noopener noreferrer" class="btn-missao btn-missao-github">💻 GitHub</a>`
                        : ""
                }
            </div>
        `;
    }

    const listaImagens = Array.isArray(projeto.imagens) && projeto.imagens.length > 0
        ? projeto.imagens
        : projeto.imagem
            ? [projeto.imagem]
            : [];

    const badgeGaleriaHtml =
        listaImagens.length > 1
            ? `<span class="missao-gallery-badge">📷 ${listaImagens.length} fotos</span>`
            : "";

    card.innerHTML = `
        <div class="missao-thumb-wrapper" data-placeholder="true">
            <img class="missao-thumb-img" alt="Preview do projeto ${projeto.nome}" loading="lazy" />
            ${badgeGaleriaHtml}
            <div class="missao-thumb-placeholder">
                <span class="placeholder-icon">🖼️</span>
                <span class="placeholder-text">Preview em breve</span>
            </div>
        </div>

        <div class="missao-header">
            <h3>${projeto.nome}</h3>
            <div class="missao-badges">
                <span class="badge badge-rank ${rankClass}">Rank: ${projeto.rank}</span>
                <span class="badge badge-status ${statusClass}">${projeto.status}</span>
            </div>
        </div>

        <div class="missao-detalhes">
            <div class="missao-tech-chips">
                ${projeto.tecnologias
                    .map((tech) => `<span class="missao-tech-chip">${tech}</span>`)
                    .join("")}
            </div>
            <p><strong>Conhecimentos:</strong> ${projeto.conhecimentosAplicados.join(" · ")}</p>
            <p>${projeto.descricao}</p>
        </div>
        ${linksHtml}
    `;

    const wrapper = card.querySelector(".missao-thumb-wrapper");
    const imgEl = card.querySelector(".missao-thumb-img");

    if (wrapper && imgEl && listaImagens.length > 0) {
        const capaPrincipal = listaImagens[0];
        const baseSemExt = capaPrincipal.replace(/\.[^.]+$/, "");
        const candidatos = [
            capaPrincipal,
            `${baseSemExt}.jpg`,
            `${baseSemExt}.jpeg`,
            `${baseSemExt}.webp`,
        ];
        const tentativas = [...new Set(candidatos)];
        let idxTentativa = 0;

        imgEl.addEventListener("load", () => {
            wrapper.removeAttribute("data-placeholder");
            wrapper.classList.add("has-image");
            wrapper.setAttribute("role", "button");
            wrapper.setAttribute("tabindex", "0");
            wrapper.title =
                listaImagens.length > 1
                    ? `Clique para ver a galeria (${listaImagens.length} fotos)`
                    : "Clique para ampliar a imagem";

            const imagensParaGaleria =
                listaImagens.length > 1 ? listaImagens : [imgEl.src];

            const abrir = () => abrirLightboxProjeto(imagensParaGaleria, projeto.nome, 0);
            wrapper.addEventListener("click", abrir);
            wrapper.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    abrir();
                }
            });
        });

        imgEl.addEventListener("error", () => {
            idxTentativa += 1;
            if (idxTentativa < tentativas.length) {
                imgEl.src = tentativas[idxTentativa];
            } else {
                imgEl.style.display = "none";
            }
        });

        imgEl.src = tentativas[0];
    }

    return card;
}

function mostrarProjetos(listaProjetos) {
    let container = document.getElementById("containerProjetos");
    container.innerHTML = "";

    for (let i = 0; i < listaProjetos.length; i++) {
        let card = criarCardProjeto(listaProjetos[i]);

        container.appendChild(card);
    }
}

function filtrarProjetos() {
    const statusSelecionado = document.getElementById("filtroStatus").value;
    const rankSelecionado = document.getElementById("filtroRank").value;

    return projetos.filter((projeto) => {
        const statusCombina =
            statusSelecionado === "Todos" || projeto.status === statusSelecionado;
        const rankCombina =
            rankSelecionado === "Todos" || projeto.rank === rankSelecionado;

        return statusCombina && rankCombina;
    });
}

function atualizarProjetosFiltrados() {
    mostrarProjetos(filtrarProjetos());
}

function popularFiltros() {
    const statusSelect = document.getElementById("filtroStatus");
    const rankSelect = document.getElementById("filtroRank");
    if (!statusSelect || !rankSelect) return;

    statusSelect.innerHTML = "";
    rankSelect.innerHTML = "";

    const statusUnicos = ["Todos", ...new Set(projetos.map((projeto) => projeto.status))];
    const rankUnicos = ["Todos", ...new Set(projetos.map((projeto) => projeto.rank))];

    statusUnicos.forEach((status) => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
    });

    rankUnicos.forEach((rank) => {
        const option = document.createElement("option");
        option.value = rank;
        option.textContent = rank;
        rankSelect.appendChild(option);
    });

    statusSelect.addEventListener("change", atualizarProjetosFiltrados);
    rankSelect.addEventListener("change", atualizarProjetosFiltrados);
}

function configurarNavbarAtiva() {
    const links = document.querySelectorAll(".navbar-links .nav-link");
    if (!links.length) return;

    const secoes = Array.from(links)
        .map((link) => {
            const id = link.getAttribute("href")?.replace("#", "");
            return { link, el: id ? document.getElementById(id) : null };
        })
        .filter((item) => item.el);

    const atualizarAtivo = () => {
        const scrollPos = window.scrollY + 140;
        let ativoAtual = secoes[0];

        secoes.forEach((item) => {
            if (item.el.offsetTop <= scrollPos) {
                ativoAtual = item;
            }
        });

        links.forEach((l) => l.classList.remove("active"));
        if (ativoAtual) ativoAtual.link.classList.add("active");
    };

    window.addEventListener("scroll", atualizarAtivo, { passive: true });
    atualizarAtivo();
}

document.addEventListener("DOMContentLoaded", () => {
    carregarInformacoes();
    mostrarSkills(minhasSkills);
    configurarFiltroSkills();
    configurarNavbarAtiva();
    popularFiltros();
    atualizarProjetosFiltrados();
    atualizarPontuacaoNinja();
    atualizarTempo();
    setInterval(atualizarTempo, 1000);
});

// ───────────────── PONTUAÇÃO NINJA ─────────────────

function calcularPontuacaoNinja() {
    let pontosTotal = 0;

    // Contar pontos por missão completada
    projetos.forEach(projeto => {
        if (projeto.status === "Concluída") {
            if (projeto.rank === "Genin") {
                pontosTotal += 1;
            } else if (projeto.rank === "Chuunin") {
                pontosTotal += 2;
            } else if (projeto.rank === "Jounin") {
                pontosTotal += 3;
            } else if (projeto.rank === "Rank S" || projeto.rank === "Kage") {
                pontosTotal += 5;
            }
        }
    });

    return pontosTotal;
}

function obterNivelNinja(pontos) {
    if (pontos < 4) {
        return "Genin";
    } else if (pontos < 10) {
        return "Chuunin";
    } else if (pontos < 12) {
        return "Jounin";
    } else {
        return "Hokage";
    }
}

function contarMissoesCompletas() {
    return projetos.filter(projeto => projeto.status === "Concluída").length;
}

function atualizarPontuacaoNinja() {
    const pontos = calcularPontuacaoNinja();
    const nivel = obterNivelNinja(pontos);
    const missoesCompletas = contarMissoesCompletas();
    const maxPontos = 12; // 3 missões * 3 pontos máximo = 9, mas colocamos 12 para margem
    const percentual = Math.min((pontos / maxPontos) * 100, 100);

    document.getElementById("pontosTotais").textContent = pontos;
    document.getElementById("nivelNinja").textContent = nivel;
    document.getElementById("missoesCompletas").textContent = missoesCompletas;
    document.getElementById("barraProgresso").style.width = percentual + "%";

    let textoProgresso = "";
    if (pontos < 4) {
        textoProgresso = `${pontos}/4 pontos para Chuunin`;
    } else if (pontos < 10) {
        textoProgresso = `${pontos}/10 pontos para Jounin`;
    } else if (pontos < 12) {
        textoProgresso = `${pontos}/12 pontos para Hokage`;
    } else {
        textoProgresso = `Parabéns! Você alcançou o nível máximo (Hokage)! 🎉`;
    }

    document.getElementById("textoProgresso").textContent = textoProgresso;
}

//api Naruto
// Lista de 100 personagens famosos
const ninjasFamosos = [
    "Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake",
    "Itachi Uchiha", "Minato Namikaze", "Jiraiya", "Orochimaru",
    "Tsunade", "Gaara", "Hinata Hyuga", "Rock Lee",
    "Neji Hyuga", "Shikamaru Nara", "Madara Uchiha", "Obito Uchiha",
    "Pain", "Konan", "Killer Bee", "Hashirama Senju",
    "Tobirama Senju", "Hiruzen Sarutobi", "Sai", "Yamato",
    "Temari", "Kankurō", "Might Guy", "Asuma Sarutobi",
    "Kurenai Yūhi", "Shino Aburame", "Kiba Inuzuka", "Chōji Akimichi",
    "Ino Yamanaka", "Tenten", "Hidan", "Kakuzu",
    "Deidara", "Sasori", "Kisame Hoshigaki", "Zetsu",
    "Nagato", "Konohamaru Sarutobi", "Mitsuki", "Boruto Uzumaki",
    "Sarada Uchiha", "Himawari Uzumaki", "Kawaki", "Shikadai Nara",
    "Inojin Yamanaka", "Chōchō Akimichi", "Metal Lee", "Toneri Ōtsutsuki",
    "Momoshiki Ōtsutsuki", "Kinshiki Ōtsutsuki", "Urashiki Ōtsutsuki", "Kaguya Ōtsutsuki",
    "Hagoromo Ōtsutsuki", "Hamura Ōtsutsuki", "Indra Ōtsutsuki", "Ashura Ōtsutsuki",
    "Dan Katō", "Shisui Uchiha", "Fugaku Uchiha", "Mikoto Uchiha",
    "Izuna Uchiha", "Rin Nohara", "Yahiko", "Jūgo",
    "Suigetsu Hōzuki", "Karin", "Kushina Uzumaki", "Mito Uzumaki",
    "Haku", "Zabuza Momochi", "Kimimaro", "Kabuto Yakushi",
    "Third Raikage", "Fourth Raikage (A)", "Darui", "Kurotsuchi",
    "Onoki", "Mū", "Pakura", "Rasa",
    "Chiyo", "Anko Mitarashi", "Ibiki Morino", "Iruka Umino",
    "Mizuki", "Kotetsu Hagane", "Izumo Kamizuke", "Aoba Yamashiro",
    "Shizune", "Tonbo Tobitake", "Might Duy", "Akamaru"
];

let cachePersonagens = null;
let ultimoNinjaInvocado = null;

async function carregarNinja() {
    const statusElement = document.getElementById("statusNinja");
    const btnNinjaEl = document.getElementById("btnNinja");
    const ninjaContainer = document.getElementById("ninja");

    if (statusElement) statusElement.innerText = "結印... Kuchiyose no Jutsu! (Invocando...)";
    if (btnNinjaEl) btnNinjaEl.disabled = true;

    if (ninjaContainer) {
        ninjaContainer.innerHTML = `
            <div class="kuchiyose-smoke-box" aria-hidden="true">
                <div class="kuchiyose-seal">術</div>
                <div class="smoke-puff puff-1">💨</div>
                <div class="smoke-puff puff-2">☁️</div>
                <div class="smoke-puff puff-3">💨</div>
                <p class="kuchiyose-text">Kuchiyose no Jutsu!</p>
            </div>
        `;
    }

    try {
        const delayMinimo = new Promise((resolve) => setTimeout(resolve, 550));

        if (!cachePersonagens) {
            const resposta = await fetch("https://dattebayo-api.onrender.com/characters?limit=150");
            if (!resposta.ok) {
                throw new Error(`Erro HTTP: ${resposta.status}`);
            }
            const dados = await resposta.json();
            cachePersonagens = Array.isArray(dados.characters) ? dados.characters : [];
        }

        await delayMinimo;

        const personagensEncontrados = cachePersonagens.filter((character) =>
            ninjasFamosos.includes(character.name)
        );

        const listaBase =
            personagensEncontrados.length > 0 ? personagensEncontrados : cachePersonagens;

        if (listaBase.length === 0) {
            throw new Error("Nenhum personagem retornado pela API.");
        }

        let candidatos = listaBase;
        if (listaBase.length > 1 && ultimoNinjaInvocado) {
            candidatos = listaBase.filter((c) => c.name !== ultimoNinjaInvocado);
        }

        const randomIndex = Math.floor(Math.random() * candidatos.length);
        const personagem = candidatos[randomIndex];
        ultimoNinjaInvocado = personagem.name;

        exibirPersonagem(personagem);
        if (statusElement) {
            statusElement.innerText =
                personagensEncontrados.length > 0
                    ? "✅ Ninja lendário invocado!"
                    : "⚠️ Nenhum famoso encontrado, exibindo ninja aleatório.";
        }
    } catch (erro) {
        console.error("Erro na invocação:", erro);
        if (statusElement) statusElement.innerText = "❌ Falha na invocação. Tente novamente!";
        if (ninjaContainer) {
            ninjaContainer.innerHTML =
                "<p style='color: #ff6b6b; text-align: center;'>Falha ao carregar o perfil do ninja.</p>";
        }
    } finally {
        if (btnNinjaEl) btnNinjaEl.disabled = false;
    }
}

function exibirPersonagem(dados) {
    const rawImg =
        dados.images && dados.images.length > 0 ? String(dados.images[0]) : "";
    const imagem = /^https?:\/\//i.test(rawImg) ? rawImg : "img/favicon.svg";
    const nome = dados.name ? String(dados.name) : "Ninja Desconhecido";
    const clan = dados.personal?.clan
        ? Array.isArray(dados.personal.clan)
            ? dados.personal.clan.join(", ")
            : String(dados.personal.clan)
        : "Desconhecido";
    const vila = dados.personal?.affiliation
        ? Array.isArray(dados.personal.affiliation)
            ? dados.personal.affiliation.slice(0, 2).join(", ")
            : String(dados.personal.affiliation)
        : "Desconhecida";
    const rank = dados.rank?.ninjaRank
        ? typeof dados.rank.ninjaRank === "object"
            ? String(Object.values(dados.rank.ninjaRank)[0])
            : String(dados.rank.ninjaRank)
        : "Desconhecido";
    const jutsus =
        dados.jutsu && dados.jutsu.length > 0
            ? dados.jutsu.slice(0, 3).join(", ")
            : "Não informado";

    const container = document.getElementById("ninja");
    if (!container) return;

    container.textContent = "";

    const card = document.createElement("div");
    card.className = "cardNaruto";

    const imgEl = document.createElement("img");
    imgEl.src = imagem;
    imgEl.alt = nome;
    imgEl.addEventListener("error", () => {
        imgEl.src = "img/favicon.svg";
    });

    const info = document.createElement("div");
    info.className = "infoNaruto";

    const h2 = document.createElement("h2");
    h2.textContent = nome;
    info.appendChild(h2);

    const campos = [
        ["Clã:", clan],
        ["Vila:", vila],
        ["Rank:", rank],
        ["Jutsus:", jutsus],
    ];

    campos.forEach(([rotulo, valor]) => {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${rotulo} `;
        p.appendChild(strong);
        p.appendChild(document.createTextNode(valor));
        info.appendChild(p);
    });

    card.appendChild(imgEl);
    card.appendChild(info);
    container.appendChild(card);
}

const btnNinja = document.getElementById("btnNinja");
if (btnNinja) {
    btnNinja.addEventListener("click", carregarNinja);
}

/*---------------------- SHARINGAN -----------------*/
const sharingans = document.querySelectorAll(".sharingan");

sharingans.forEach((sharinganOlho) => {
    const pupila = sharinganOlho.querySelector(".pupila");

    if (pupila && sharinganOlho) {
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let animando = false;

        const maxDistance = 10;

        function animatePupila() {
            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;

            pupila.style.transform = `translate(calc(-50% + ${currentX.toFixed(2)}px), calc(-50% + ${currentY.toFixed(2)}px))`;

            if (Math.hypot(targetX - currentX, targetY - currentY) > 0.05) {
                requestAnimationFrame(animatePupila);
            } else {
                animando = false;
            }
        }

        document.addEventListener(
            "mousemove",
            function (event) {
                const rect = sharinganOlho.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const deltaX = event.clientX - centerX;
                const deltaY = event.clientY - centerY;
                const distance = Math.hypot(deltaX, deltaY);
                const clampedDistance = Math.min(distance, maxDistance);

                targetX = distance === 0 ? 0 : (deltaX / distance) * clampedDistance;
                targetY = distance === 0 ? 0 : (deltaY / distance) * clampedDistance;

                if (!animando) {
                    animando = true;
                    requestAnimationFrame(animatePupila);
                }
            },
            { passive: true }
        );
    }
});

// ───────────────── CONTROLE DO SHARINGAN ─────────────────
const btnSharingan = document.getElementById("btnSharingan");
const containerOlhos = document.querySelector(".olhos");

if (btnSharingan && containerOlhos) {
    btnSharingan.addEventListener("click", () => {
        const estaOculto = containerOlhos.classList.toggle("olhos-ocultos");
        const sharinganText = btnSharingan.querySelector(".sharingan-text");

        if (estaOculto) {
            btnSharingan.classList.remove("active");
            btnSharingan.setAttribute("aria-pressed", "false");
            if (sharinganText) sharinganText.textContent = "Sharingan: OFF";
        } else {
            btnSharingan.classList.add("active");
            btnSharingan.setAttribute("aria-pressed", "true");
            if (sharinganText) sharinganText.textContent = "Sharingan: ON";
        }
    });
}

// ───────────────── MÚSICA DE FUNDO ─────────────────
const btnMusic = document.getElementById("btnMusic");
const bgMusic = document.getElementById("bgMusic");

if (btnMusic && bgMusic) {
    bgMusic.volume = 0.4;

    btnMusic.addEventListener("click", () => {
        const musicText = btnMusic.querySelector(".music-text");

        if (bgMusic.paused) {
            bgMusic
                .play()
                .then(() => {
                    btnMusic.classList.add("playing");
                    btnMusic.setAttribute("aria-pressed", "true");
                    if (musicText) musicText.textContent = "Pause";
                })
                .catch((erro) => {
                    console.error("Não foi possível reproduzir o áudio:", erro);
                });
        } else {
            bgMusic.pause();
            btnMusic.classList.remove("playing");
            btnMusic.setAttribute("aria-pressed", "false");
            if (musicText) musicText.textContent = "Play";
        }
    });
}