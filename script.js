const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado: "1. Qual aspecto da produção de refeições ou produtos alimentícios mais desperta seu interesse?",
    alternativas: [
      {
        texto: "A combinação de sabores, a apresentação visual do prato e a criação de experiências sensoriais.",
        afirmacoes: "Sua relação com a comida é artística e sensorial, focada em transformar ingredientes em pratos expressivos e memoráveis."
      },
      {
        texto: "A transformação química dos ingredientes, a conservação dos alimentos e o controle de qualidade industrial.",
        afirmacoes: "Você enxerga a comida a partir de uma perspectiva científica, interessando-se pela físico-química e pela tecnologia dos processos alimentares."
      }
    ],
  },
  {
    enunciado: "2. Em um ambiente de produção de alimentos, qual tarefa você preferiria liderar?",
    alternativas: [
      {
        texto: "Elaborar o menu da estação, harmonizar temperos e supervisionar a montagem dos pratos na cozinha.",
        afirmacoes: "Sua vocação está na criação culinária e na gestão do ambiente de cozinha, onde o feeling e a estética comandam a produção."
      },
      {
        texto: "Dimensionar equipamentos, otimizar linhas de embalagem e garantir a conformidade com as normas sanitárias.",
        afirmacoes: "Sua inclinação é voltada para a gestão de processos industriais, buscando eficiência, escala e segurança microbiológica."
      }
    ],
  },
  {
    enunciado: "3. O que você acha mais fascinante ao estudar um novo ingrediente?",
    alternativas: [
      {
        texto: "A origem cultural do ingrediente, suas histórias regionais e a versatilidade de harmonização em receitas.",
        afirmacoes: "Para você, a cultura alimentar e a tradição dos ingredientes enriquecem a narrativa por trás de cada preparação."
      },
      {
        texto: "A tabela nutricional, a vida útil de prateleira (shelf life) e as propriedades funcionais das moléculas.",
        afirmacoes: "Para você, a análise de compostos nutricionais e a vida útil do produto são os pilares para desenvolver alimentos seguros e nutritivos."
      }
    ],
  },
  {
    enunciado: "4. Qual tipo de desafio em uma cozinha ou fábrica você gostaria de resolver?",
    alternativas: [
      {
        texto: "Reinventar um prato clássico com novas texturas e técnicas de alta gastronomia.",
        afirmacoes: "Diante de desafios, sua criatividade se traduz na inovação conceitual e no aprimoramento do paladar."
      },
      {
        texto: "Desenvolver uma nova embalagem biodegradável ou formular um produto ultraprocessado de forma mais saudável.",
        afirmacoes: "Diante de desafios, seu foco é aplicar tecnologia para resolver problemas de sustentabilidade, formulação e conservação em larga escala."
      }
    ],
  },
  {
    enunciado: "5. Para você, qual é o principal objetivo final da área de alimentos?",
    alternativas: [
      {
        texto: "Proporcionar prazer, resgatar memórias afetuosas e celebrar a cultura através do ato de comer.",
        afirmacoes: "Por fim, você acredita que alimentar é um ato social, emotivo e cultural que conecta as pessoas através do sabor."
      },
      {
        texto: "Garantir a segurança alimentar, desenvolver produtos inovadores e abastecer a população com eficiência.",
        afirmacoes: "Por fim, você enxerga a produção alimentar como uma ferramenta essencial de abastecimento global, padronização e avanço tecnológico."
      }
    ],
  },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostraResultado();
    return;
  }
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  caixaAlternativas.textContent = ""; 
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal += afirmacoes + " ";
  atual++;
  mostraPergunta();
}

function mostraResultado() {
  caixaPerguntas.textContent = "Seu Perfil Profissional:";
  caixaAlternativas.textContent = "";
  textoResultado.textContent = historiaFinal.trim();
  caixaResultado.classList.remove("esconder");
}

function reiniciarQuiz() {
  atual = 0;
  historiaFinal = "";
  caixaResultado.classList.add("esconder");
  mostraPergunta();
}

mostraPergunta();