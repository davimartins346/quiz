const perguntasBanco = [
    {
        pergunta: "Qual é a principal função das hemácias?",
        opcoes: [
            "Transporte de oxigênio",
            "Defesa do organismo",
            "Coagulação sanguínea",
            "Produção de anticorpos"
        ],
        correta: 0
    },
    {
        pergunta: "O que são leucócitos?",
        opcoes: [
            "Glóbulos brancos",
            "Glóbulos vermelhos",
            "Plaquetas",
            "Plasma"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a função das plaquetas?",
        opcoes: [
            "Coagulação sanguínea",
            "Transporte de gases",
            "Combate a infecções",
            "Transporte de nutrientes"
        ],
        correta: 0
    },
    {
        pergunta: "O que significa hematopoiese?",
        opcoes: [
            "Formação das células sanguíneas",
            "Destruição das hemácias",
            "Circulação do sangue",
            "Coagulação do sangue"
        ],
        correta: 0
    },
    {
        pergunta: "Onde são produzidas as células sanguíneas?",
        opcoes: [
            "Medula óssea",
            "Fígado",
            "Baço",
            "Rins"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a proteína responsável pelo transporte de oxigênio?",
        opcoes: [
            "Hemoglobina",
            "Albumina",
            "Globulina",
            "Fibrinogênio"
        ],
        correta: 0
    },
    {
        pergunta: "O que é anemia?",
        opcoes: [
            "Redução de hemácias ou hemoglobina",
            "Aumento de leucócitos",
            "Redução de plaquetas",
            "Aumento do volume sanguíneo"
        ],
        correta: 0
    },
    {
        pergunta: "Qual o tipo sanguíneo considerado doador universal?",
        opcoes: [
            "O negativo",
            "AB positivo",
            "A positivo",
            "B negativo"
        ],
        correta: 0
    },
    {
        pergunta: "O que é leucemia?",
        opcoes: [
            "Câncer dos glóbulos brancos",
            "Deficiência de ferro",
            "Excesso de hemácias",
            "Doença das plaquetas"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a função do plasma sanguíneo?",
        opcoes: [
            "Transportar nutrientes e hormônios",
            "Produzir anticorpos",
            "Coagular o sangue",
            "Transportar oxigênio"
        ],
        correta: 0
    },
    {
        pergunta: "O que são eritrócitos?",
        opcoes: [
            "Hemácias",
            "Leucócitos",
            "Plaquetas",
            "Linfócitos"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a vida média de uma hemácia?",
        opcoes: [
            "120 dias",
            "30 dias",
            "1 ano",
            "7 dias"
        ],
        correta: 0
    },
    {
        pergunta: "O que é hemofilia?",
        opcoes: [
            "Doença hemorrágica hereditária",
            "Excesso de ferro no sangue",
            "Infecção sanguínea",
            "Aumento de glóbulos vermelhos"
        ],
        correta: 0
    },
    {
        pergunta: "Qual célula sanguínea é responsável pela imunidade?",
        opcoes: [
            "Leucócitos",
            "Hemácias",
            "Plaquetas",
            "Eritrócitos"
        ],
        correta: 0
    },
    {
        pergunta: "O que significa hematócrito?",
        opcoes: [
            "Porcentagem de hemácias no sangue",
            "Número de leucócitos",
            "Quantidade de plaquetas",
            "Volume plasmático"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a principal função dos linfócitos?",
        opcoes: [
            "Produção de anticorpos",
            "Transporte de oxigênio",
            "Coagulação",
            "Fagocitose"
        ],
        correta: 0
    },
    {
        pergunta: "O que é trombocitopenia?",
        opcoes: [
            "Redução de plaquetas",
            "Aumento de hemácias",
            "Redução de leucócitos",
            "Aumento de linfócitos"
        ],
        correta: 0
    },
    {
        pergunta: "Qual a cor do sangue arterial?",
        opcoes: [
            "Vermelho vivo",
            "Vermelho escuro",
            "Azul",
            "Roxo"
        ],
        correta: 0
    },
    {
        pergunta: "O que é policitemia?",
        opcoes: [
            "Aumento de hemácias",
            "Redução de plaquetas",
            "Aumento de leucócitos",
            "Redução de hemoglobina"
        ],
        correta: 0
    },
    {
        pergunta: "Qual exame avalia as células sanguíneas?",
        opcoes: [
            "Hemograma",
            "Raio-X",
            "Ultrassom",
            "Ressonância"
        ],
        correta: 0
    }
];

// Variáveis globais
let perguntasAtuais = [];
let respostasUsuario = new Array(20).fill(null);
let pontuacao = 0;
let currentSlide = 0;
let usuarioCadastrado = false;

// Função para embaralhar e selecionar 20 perguntas
function selecionarPerguntas() {
    const embaralhadas = [...perguntasBanco].sort(() => Math.random() - 0.5);
    perguntasAtuais = embaralhadas.slice(0, 20);
    respostasUsuario = new Array(20).fill(null);
    pontuacao = 0;
    currentSlide = 0;
    atualizarScore();
}

// Função para verificar se a pergunta atual foi respondida
function perguntaAtualRespondida() {
    return respostasUsuario[currentSlide] !== null;
}

// Função para atualizar estado do botão próximo
function atualizarBotaoProximo() {
    const nextBtn = document.getElementById('nextBtn');
    const warningMsg = document.getElementById('warningMessage');

    if (!perguntaAtualRespondida() && currentSlide < 19) {
        nextBtn.disabled = true;
        nextBtn.classList.add('next-unanswered');
        warningMsg.classList.add('show');
    } else {
        nextBtn.disabled = false;
        nextBtn.classList.remove('next-unanswered');
        warningMsg.classList.remove('show');
    }

    if (currentSlide === 19) {
        nextBtn.disabled = true;
    }
}

// Função para renderizar o carrossel
function renderizarCarrossel() {
    const container = document.getElementById('carouselContainer');
    let html = '';

    perguntasAtuais.forEach((pergunta, index) => {
        const respostaSelecionada = respostasUsuario[index];
        const isActive = index === currentSlide ? 'active' : '';

        html += `
                    <div class="carousel-slide ${isActive}" data-slide="${index}">
                        <div class="question-number">Questão ${index + 1} de 20</div>
                        <div class="question-text">${pergunta.pergunta}</div>
                        <div class="options">
                `;

        pergunta.opcoes.forEach((opcao, optIndex) => {
            let optionClass = 'option';

            if (respostaSelecionada !== null) {
                if (optIndex === pergunta.correta) {
                    optionClass += ' correct';
                } else if (optIndex === respostaSelecionada && optIndex !== pergunta.correta) {
                    optionClass += ' incorrect';
                }
                optionClass += ' disabled';
            }

            html += `
                        <div class="${optionClass}" onclick="responderPergunta(${index}, ${optIndex})">
                            ${opcao}
                        </div>
                    `;
        });

        html += `
                        </div>
                    </div>
                `;
    });

    container.innerHTML = html;
    atualizarBotoes();
    atualizarBotaoProximo();
    document.getElementById('progress').textContent = `Questão ${currentSlide + 1}/20`;
}

// Função para responder pergunta
window.responderPergunta = function (perguntaIndex, opcaoIndex) {
    if (respostasUsuario[perguntaIndex] !== null) return;

    respostasUsuario[perguntaIndex] = opcaoIndex;

    if (opcaoIndex === perguntasAtuais[perguntaIndex].correta) {
        pontuacao++;
    }

    atualizarScore();
    renderizarCarrossel();
    atualizarBotaoProximo();

    // Verificar se todas foram respondidas
    if (respostasUsuario.every(r => r !== null)) {
        setTimeout(() => {
            alert(`Parabéns! Você completou o quiz! Pontuação final: ${pontuacao}/20`);
        }, 100);
    }
};

// Função para atualizar pontuação
function atualizarScore() {
    document.getElementById('score').textContent = `Acertos: ${pontuacao}/20`;
}

// Função para atualizar botões de navegação
function atualizarBotoes() {
    document.getElementById('prevBtn').disabled = currentSlide === 0;
}

// Navegação do carrossel
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        renderizarCarrossel();
        atualizarBotaoProximo();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    if (perguntaAtualRespondida() && currentSlide < 19) {
        currentSlide++;
        renderizarCarrossel();
        atualizarBotaoProximo();
    }
});

// Cadastro
document.getElementById('btnCadastrar').addEventListener('click', () => {
    const nome = document.getElementById('nomeCompleto').value.trim();

    if (nome === '') {
        alert('Por favor, digite seu nome completo!');
        return;
    }

    usuarioCadastrado = true;
    document.getElementById('cadastroSection').style.display = 'none';
    document.getElementById('quizSection').style.display = 'block';
    document.getElementById('userName').textContent = `👤 ${nome}`;

    selecionarPerguntas();
    renderizarCarrossel();
});

// Reset do quiz
document.getElementById('resetQuizBtn').addEventListener('click', () => {
    selecionarPerguntas();
    renderizarCarrossel();
});

// Verificar Enter no input
document.getElementById('nomeCompleto').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('btnCadastrar').click();
    }
});

// Inicialização
selecionarPerguntas();