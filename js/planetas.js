// W: Armazena as informacoes cientificas, nome, descricao, imagens e curiosidades
const planetas = {
sol: {
    nome: "Sol",
    descricao: "A estrela central do Sistema Solar, principal fonte de luz e energia para os planetas.",
    imagem: "imagens/sol.png",
    diametro: "1,4 milhao de km",
    temperatura: "5.500 C (superficie))",
    rotacao: "25 dias (equador)",
    translacao: "Nao se aplica (ao redor do Sol)",
    distancia: "0km",
    curiosidade:"O sol concentra aproximadamente 99,86% de toda a massa do Sistema Solar. A sua luz demora cerca de 8min e 20seg para chegar a Terra."
    },

    mercurio: {
        nome: "Mercurio",
        descricao: "O menor do Sistema Solar e o mais proximo do Sol.",
        imagem: "imagens/mercurio.png",
        diametro: "4.879 km",
        temperatura: "167 °C (média)",
        rotacao: "58,6 dias",
        translacao: "88 dias",
        distancia: "57,9 milhões de km",
        curiosidade: "Um dia solar em Mercúrio dura aproximadamente 176 dias terrestres, o equivalente a dois anos do próprio planeta."
    },

    venus: {
        nome: "Venus",
        descricao: "O segundo planeta do Sistema Solar e o mais quente de todos.",
        imagem: "imagens/venus.png",
        diametro: "12.104 km",
        temperatura: "464 °C (média)",
        rotacao: "243 dias (retrógrada)",
        translacao: "224,7 dias",
        distancia: "108,2 milhões de km",
        curiosidade: "Vênus demora mais tempo para completar uma rotação em seu próprio eixo do que para completar uma volta ao redor do Sol."
    },
    
    terra: {
        nome: "Terra",
        descricao: "O terceiro planeta do Sistema Solar.",
        imagem: "imagens/terra.png",
        diametro: "12.742km",
        temperatura: "15 C (media)",
        rotacao: "23h 56min",
        translacao: "365,25 dias",
        distancia: "149,6 milhoes de km",
        curiosidade: "Aproximadamente 71% da superfície da Terra é coberta por água. Além disso, é o único planeta conhecido que abriga vida."
    },

    lua: {
        nome: "Lua",
        descricao: "O unico satelite natural da Terra, responsavel por grande parte da influencia gravitacional sobre as mares.",
        imagem: "imagens/lua.png",
        diametro: "3.475 km",
        temperatura: "-173 °C a 127 °C",
        rotacao: "27,3 dias",
        translacao: "27,3 dias (ao redor da Terra)",
        distancia: "149,6 milhões de km (aprox.)",
        curiosidade: "A Lua se afasta da Terra aproximadamente 3,8 centímetros por ano e apresenta praticamente sempre a mesma face para nosso planeta."
    },

    marte: {
        nome: "Marte",
        descricao: "Conhecido como o planeta vermelho.",
        imagem: "imagens/marte.png",
        diametro: "6.779 km",
        temperatura: "-65 °C (média)",
        rotacao: "24h 37min",
        translacao: "687 dias",
        distancia: "228 milhões de km",
        curiosidade: "Marte abriga o Monte Olimpo, o maior vulcão conhecido do Sistema Solar, com aproximadamente 22 quilômetros de altura acima do nível de referência marciano."
    },

    jupiter: {
        nome: "Jupiter",
        descricao: "O maior planeta do Sistema Solar, conhecido por sua Grande Mancha Vermelha",
        imagem: "imagens/jupiter.png",
        diametro: "139.822 km",
        temperatura: "-110 °C (média)",
        rotacao: "9h 56min",
        translacao: "11,9 anos",
        distancia: "778,5 milhões de km",
        curiosidade: "A Grande Mancha Vermelha de Júpiter é uma gigantesca tempestade observada há séculos e possui dimensões comparáveis às da Terra."
    },

    saturno: {
        nome: "Saturno",
        descricao: "O sexto planeta do Sistema Solar, conhecido por seus aneis formados principalmente por particulas de gelo.",
        imagem: "imagens/saturno.png",
        diametro: "116.464 km",
        temperatura: "-140 °C (média)",
        rotacao: "10h 39min",
        translacao: "29,4 anos",
        distancia: "1,43 bilhão de km",
        curiosidade: "Saturno possui uma densidade média menor que a da água, sendo o único planeta do Sistema Solar com essa característica."
    },

    urano: {
        nome: "Urano",
        descricao: "O setimo planeta do Sistema Solar, conhecido por sua coloracao azul-esverdada e sua rotacao extremamente inclinada.",
        imagem: "imagens/urano.png",
        diametro: "50.724 km",
        temperatura: "-195 °C (média)",
        rotacao: "17h 14min (retrógrada)",
        translacao: "84 anos",
        distancia: "2,87 bilhões de km",
        curiosidade: "Urano possui uma inclinação axial de aproximadamente 98 graus, fazendo com que o planeta praticamente gire deitado."
    },

    netuno: {
        nome: "Netuno",
        descricao: "O planeta mais distante do Sol, conhecido por sua coloracao azulada e seus ventos extremamentes fortes.",
        imagem: "imagens/netuno.png",
        diametro: "49.244 km",
        temperatura: "-200 °C (média)",
        rotacao: "16h 7min",
        translacao: "164,8 anos",
        distancia: "4,5 bilhões de km",
        curiosidade: "Netuno foi descoberto em 1846 com a ajuda de previsões matemáticas. Seus ventos podem ultrapassar 2.000 km/h."
    },
};

// W: pega as informacoes dps do ? da URL
const parametros = new URLSearchParams(window.location.search); //URLSearchParams: permite consultar essas infos
// W: identifica qual planeta foi selecionado
let planetaSelecionado = parametros.get("planeta");

// W: define a Terra como padrao caso o planeta nao seja encontrado
if (!Object.hasOwn(planetas, planetaSelecionado)) {
    planetaSelecionado = "terra";
}// W: buscar as infos do planeta selecionado
const planeta = planetas[planetaSelecionado];

// W: titulo da pagina
document.getElementById("nome-planeta").textContent = planeta.nome;
// W: descricao do planeta
document.getElementById("descricao-planeta").textContent = planeta.descricao;
// W: caminho da imagem do planeta
document.getElementById("imagem-planeta").src = planeta.imagem;
// W: texto alternativo da imagem
document.getElementById("imagem-planeta").alt = planeta.nome;

// W: diametro
document.getElementById("diametro-planeta"). textContent = planeta.diametro;
// W: temperatura
document.getElementById("temperatura-planeta"). textContent = planeta.temperatura;
// W: rotacao
document.getElementById("rotacao-planeta"). textContent = planeta.rotacao;
// W: translacao
document.getElementById("translacao-planeta"). textContent = planeta.translacao;
// W: distancia do sol
document.getElementById("distancia-planeta"). textContent = planeta.distancia;

// W: curiosidade de acordo com o planeta
document.getElementById("curiosidade-planeta").textContent = planeta.curiosidade;

// W: Array que vai definir a ordem de navegacao dos astros
const ordemPlanetas = [
    "sol",
    "mercurio",
    "venus",
    "terra",
    "lua",
    "marte",
    "jupiter",
    "saturno",
    "urano",
    "netuno"
];

// W: identifica o prox. e ante. array
const posicaoAtual = ordemPlanetas.indexOf(planetaSelecionado);

// W: localiza as setas no HTML
const botaoAnterior = document.getElementById("planeta-anterior");
const botaoProximo = document.getElementById("planeta-proximo");

// W: verifica se existe um planeta anterior
if (posicaoAtual > 0) {
    const anterior = ordemPlanetas[posicaoAtual - 1];

    botaoAnterior.href = "planet-detail.html?planeta=" + anterior;
    botaoAnterior.textContent = "← " + planetas[anterior].nome;
} else {
    botaoAnterior.style.visibility = "hidden";
}

// W: verifica se existe um proximo planeta
if (posicaoAtual < ordemPlanetas.length - 1) { //length: retorna a quantidade de elementos do array
    const proximo = ordemPlanetas[posicaoAtual + 1];

    botaoProximo.href = "planet-detail.html?planeta=" + proximo; //href vai definir o local onde o botao vai direcionar
    botaoProximo.textContent = planetas[proximo].nome + " →"; //coloca os nomes de cada planeta
} else {
    botaoProximo.style.visibility = "hidden"; //esconde a seta
}
