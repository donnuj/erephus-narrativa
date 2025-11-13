// data/story.js

// Cenas de exemplo - Fera de Raiva

const STORY_SCENES = [
  {
    id: "intro",
    title: "Aproximação da Fera",
    text: `
Você está nas margens de Lumenhavn. O chão treme, poeira sobe 
e gritos ecoam pelos becos. Uma massa de metal retorcido e restos 
de tecido caiu do céu há poucos dias. Agora isso anda.

A Fera de Raiva está vindo na direção da vila, esmagando carroças e paredes. 
Atrás de você, crianças e um velho ferido. 
O seu Item Personalíssimo vibra, pronto para responder ao seu Desejo.`,
    choices: [
      {
        text: "Erguer o Item e tentar proteger as crianças com um escudo de luz.",
        type: "eco",
        test: {
          atributo: "emocional",
          dificuldade: 5,
          custoDesejo: 1
        },
        nextOnSuccess: "escudo_sucesso",
        nextOnFail: "escudo_falha"
      },
      {
        text: "Correr na direção da Fera e tentar desviar sua atenção com gritos.",
        type: "fisico",
        test: {
          atributo: "fisico",
          dificuldade: 7,
          custoDesejo: 0
        },
        nextOnSuccess: "provocar_sucesso",
        nextOnFail: "provocar_falha"
      }
    ]
  },
  {
    id: "escudo_sucesso",
    title: "Escudo de Proteção",
    text: `
Seu Item aquece na mão. Um círculo de energia se abre à sua frente. 
As crianças e o velho ficam dentro do brilho, 
protegidos por uma sensação de calma repentina.

A Fera avança e bate contra o escudo, que segura o primeiro impacto.`,
    choices: [
      {
        text: "Forçar o escudo para empurrar a Fera para trás (risco de Corrupção).",
        type: "eco",
        test: {
          atributo: "emocional",
          dificuldade: 7,
          custoDesejo: 2,
          riscoCorrupcaoFalha: 1
        },
        nextOnSuccess: "forcar_escudo_sucesso",
        nextOnFail: "forcar_escudo_falha"
      },
      {
        text: "Manter o escudo estável e observar melhor a criatura.",
        type: "mental",
        test: {
          atributo: "mental",
          dificuldade: 5,
          custoDesejo: 0
        },
        nextOnSuccess: "observa_sucesso",
        nextOnFail: "observa_falha"
      }
    ]
  },
  {
    id: "escudo_falha",
    title: "Escudo Instável",
    text: `
Você ergue o Item, mas o medo atravessa seu foco. 
O escudo se abre incompleto. A Fera acerta a borda do campo 
e a energia estilhaça como vidro brilhante.

As crianças ainda estão vivas, mas o impacto joga você no chão.`,
    choices: [
      {
        text: "Levantar, mesmo ferida, e tentar mais uma vez proteger o grupo.",
        type: "eco",
        test: {
          atributo: "emocional",
          dificuldade: 6,
          custoDesejo: 1,
          riscoCorrupcaoFalha: 1
        },
        nextOnSuccess: "escudo_sucesso",
        nextOnFail: "queda_e_corrompida"
      }
    ]
  },
  {
    id: "provocar_sucesso",
    title: "Chamando a Fera",
    text: `
Você corre e grita, jogando uma pedra no núcleo da Fera. 
Ela para por um segundo, inclina a cabeça de sucata na sua direção 
e muda a rota, avançando contra você, longe dos civis.

Seu Item esquenta, desaprovando sua imprudência, 
mas você conseguiu tempo.`,
    choices: [
      {
        text: "Usar o Item para criar um escudo só ao redor de você.",
        type: "eco",
        test: {
          atributo: "emocional",
          dificuldade: 5,
          custoDesejo: 1
        },
        nextOnSuccess: "sobrevive_ferida",
        nextOnFail: "queda_e_corrompida"
      }
    ]
  },
  {
    id: "provocar_falha",
    title: "Coragem Inútil",
    text: `
Você corre e grita, mas a Fera está cega de raiva. 
Ela simplesmente ignora sua provocação e continua avançando, 
passando por cima de uma carroça e se aproximando das crianças.

Você sente o Item vibrar, como se soubesse que você fez a escolha errada.`,
    choices: [
      {
        text: "Reconhecer o erro e tentar o escudo ao redor das crianças.",
        type: "eco",
        test: {
          atributo: "emocional",
          dificuldade: 5,
          custoDesejo: 1,
          riscoCorrupcaoFalha: 1
        },
        nextOnSuccess: "escudo_sucesso",
        nextOnFail: "queda_e_corrompida"
      }
    ]
  },
  {
    id: "forcar_escudo_sucesso",
    title: "O Empurrão de Luz",
    text: `
Você força o Item além do que ele gosta. 
O escudo se expande, virando uma onda de energia que empurra a Fera para trás. 
Sua pele queima, mas você aguenta.

Por alguns segundos, você ouve um sussurro vindo de dentro do Item, 
como se alguém chamasse seu nome.`,
    choices: [
      {
        text: "Encerrar a cena (fim de demo).",
        type: "narrativa",
        next: "fim_demo_bom"
      }
    ]
  },
  {
    id: "forcar_escudo_falha",
    title: "Luz Estilhaçada",
    text: `
Você tenta expandir o escudo, mas algo quebra pelo caminho. 
A onda de energia sai torta, empurra a Fera um pouco, 
e você é jogada de joelhos enquanto o Item racha na borda.

Uma sensação estranha entra pelo seu peito. 
Você sabe que forçou demais.`,
    choices: [
      {
        text: "Sentir o peso dessa decisão.",
        type: "narrativa",
        apply: { corrupcao: +1 },
        next: "fim_demo_corrompida"
      }
    ]
  },
  {
    id: "observa_sucesso",
    title: "Olhos Abertos",
    text: `
Você mantém o escudo e observa. 
Vê um núcleo de lixo celeste pulsando no centro da Fera, 
junto de símbolos que não pertencem à Superfície.

Essa coisa não nasceu aqui.`,
    choices: [
      {
        text: "Guardar essa informação e manter o escudo até alguém ajudar.",
        type: "narrativa",
        next: "fim_demo_neutro"
      }
    ]
  },
  {
    id: "observa_falha",
    title: "Vista Turva",
    text: `
Você tenta focar, mas a pressão do impacto e do medo 
embaçam sua visão. Tudo se torna um borrão de luz e sucata.

Você segura, mas não entende o que está vendo.`,
    choices: [
      {
        text: "Apenas manter o escudo enquanto puder.",
        type: "narrativa",
        next: "fim_demo_neutro"
      }
    ]
  },
  {
    id: "queda_e_corrompida",
    title: "Queda",
    text: `
Você cai, o Item quase escapa da sua mão. 
A Fera avança mais um pouco antes de ser contida por outros, 
ou por pura exaustão.

Você sente que algo do ódio da Fera ficou em você.`,
    choices: [
      {
        text: "Encerrar a cena (fim de demo).",
        type: "narrativa",
        apply: { corrupcao: +1 },
        next: "fim_demo_corrompida"
      }
    ]
  },
  {
    id: "sobrevive_ferida",
    title: "Ainda de Pé",
    text: `
O escudo segura o golpe direto, mas a força é tanta 
que você é jogada para trás. Você tosse, sente o gosto de sangue, 
mas ainda está de pé.

A Fera cambaleia, confusa. Talvez haja outra chance.`,
    choices: [
      {
        text: "Encerrar a cena (fim de demo).",
        type: "narrativa",
        next: "fim_demo_neutro"
      }
    ]
  },
  {
    id: "fim_demo_bom",
    title: "Eco de Proteção",
    text: `
A vila sobrevive ao primeiro ataque da Fera de Raiva. 
Você está exausta, mas de pé. As crianças abraçam suas pernas, 
o velho apenas sorri em silêncio.

O Item está quente, mas inteiro. 
Por hoje, o Desejo venceu a Corrupção.`,
    choices: []
  },
  {
    id: "fim_demo_corrompida",
    title: "Eco Ferido",
    text: `
Você sobreviveu, mas há algo errado no Item. 
Rachaduras finas cortam sua superfície. 
Às vezes, quando você fecha os olhos, 
vê a Fera de Raiva encarando você de dentro do brilho.

A vila está em pé. Você também.
Mas o Desejo ficou mais pesado.`,
    choices: []
  },
  {
    id: "fim_demo_neutro",
    title: "Eco em Suspenso",
    text: `
Nada foi resolvido por completo, mas você segurou o suficiente 
para que outros corressem, ajudassem, reagissem.

Em Erephus, nem toda cena termina em vitória ou queda. 
Às vezes, ela termina apenas em sobrevida.

E isso já é muito.`,
    choices: []
  }
];
