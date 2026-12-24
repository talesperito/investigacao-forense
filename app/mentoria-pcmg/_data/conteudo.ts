// Copy compartilhada pelas 3 páginas de vendas.
// Funções recebem o nome do cargo para personalizar o texto.
//
// REGRA: anunciar só o que a plataforma entrega hoje. O que está em desenvolvimento vai
// em `emBreve`, separado e sem data (CDC, art. 30: a oferta obriga quem vende).
// Situação conferida com o projeto da plataforma em 04/12/2026.

import { cortesia, explicacaoPreVenda, instrucaoCupom, preVenda, type Fase } from './preVenda';

export const pilares = [
  {
    titulo: 'Questões inéditas comentadas',
    texto: 'Cada alternativa explicada: por que a certa está certa e por que as outras estão erradas.',
    ancora: '#simulado',
  },
  {
    titulo: 'Simulados com correção dos erros',
    texto: 'Simulados que mostram o que faltou em cada erro e onde focar, com o desempenho medido por disciplina.',
    ancora: '#plataforma',
  },
  {
    titulo: 'Mentor no WhatsApp',
    texto: 'Mentor no seu WhatsApp para ajustar a rota, o ritmo e as prioridades do seu estudo.',
    ancora: '#mentor',
  },
];

// Aviso curto sobre videoaulas: nem todo tópico tem aula, e o método é outro (decisão do Tales, 20/12/2026).
export const avisoVideoaulas =
  'Nem todos os tópicos têm videoaula. No Plano Tático o foco é treinar com questões comentadas e simulados que mostram onde você erra.';

export const heroSub = (cargo: string) =>
  `Mentoria para ${cargo} da PCMG com questões inéditas comentadas alternativa por alternativa, simulados que mostram onde você erra, acompanhamento do seu desempenho e o mentor ao seu lado até a prova.`;

export const raioXIntro = (cargo: string, vagas: string) =>
  `Estabilidade, porte de arma, carreira com progressão e uma remuneração que muda o patamar da sua família. É isso que está em jogo nas ${vagas} vagas de ${cargo}. Veja a conta completa:`;

export const oQueE = {
  intro:
    'Uma mentoria que junta três coisas que quase nunca andam juntas: questões feitas para a prova da PCMG com cada alternativa explicada, números reais da sua evolução e uma pessoa acompanhando você.',
};

export const diferenciais = [
  {
    icone: 'target',
    titulo: 'Questões inéditas',
    texto:
      'Escritas no estilo da prova e revisadas uma a uma pelo mentor. Você treina com material feito para o seu concurso, não com questão reaproveitada.',
  },
  {
    icone: 'list',
    titulo: 'Comentário em cada alternativa',
    texto:
      'Não basta saber qual é a certa. Você lê por que cada alternativa errada está errada, que é exatamente onde a banca prepara a armadilha.',
  },
  {
    icone: 'book',
    titulo: 'Organizadas pelo edital',
    texto:
      'As questões ficam agrupadas pelos tópicos do edital previsto. Você sabe exatamente qual parte do conteúdo está treinando.',
  },
  {
    icone: 'chart',
    titulo: 'Desempenho por disciplina',
    texto:
      'Acertos por disciplina, questões por dia, sequência de dias estudando e recorde pessoal. Os números mostram onde a sua nota está escapando.',
  },
  {
    icone: 'sparkles',
    titulo: 'Simulados com correção dos erros',
    texto:
      'Simulados que mostram o que faltou em cada erro e onde focar. Nem todos os tópicos têm videoaula: aqui o foco é treinar e entender onde você erra.',
  },
  {
    icone: 'message',
    titulo: 'Mentor no WhatsApp',
    texto:
      'Nada de fila de suporte. Você fala com o mentor pelo WhatsApp para ajustar a estratégia, o ritmo e as prioridades e tirar as suas dúvidas.',
  },
];

export const publico = [
  'Está começando do zero e não sabe por onde atacar o edital',
  'Já estudou, mas sem direção, e sente que anda em círculos',
  'Trabalha em escala ou tem pouco tempo e precisa render em pouco tempo por dia',
  'Já fez prova, ficou a poucos pontos do corte e quer saber exatamente onde perdeu',
  'Prefere dados a achismo e quer medir a própria evolução',
];

export const objecoes = [
  {
    pergunta: 'Tenho pouco tempo. Trabalho em escala.',
    titulo: 'Treino que cabe na escala',
    resposta:
      'A plataforma guarda a disciplina e o tópico em que você parou. Abriu no intervalo do plantão, resolve algumas questões e depois continua exatamente dali. Pouco tempo com constância rende mais que maratona de fim de semana.',
  },
  {
    pergunta: 'Tenho dificuldade nas matérias específicas.',
    titulo: 'Erro vira aula',
    resposta:
      'Toda questão traz o comentário de todas as alternativas, e o desempenho por disciplina mostra onde você mais erra. A dúvida que sobrar você leva direto ao mentor no WhatsApp. Você para de estudar no escuro.',
  },
];

export const rotina = {
  titulo: 'Chega de procurar',
  tituloDourado: 'o que treinar',
  narrativa: [
    'Você entra na plataforma e continua de onde parou: a última disciplina e o último tópico ficam guardados. Resolve as questões, lê o comentário de cada alternativa e vê o seu desempenho atualizado.',
    'Sem planilha, sem caçar questão em cinco sites diferentes, sem dúvida sobre qual parte do edital está treinando.',
  ],
  passos: [
    { titulo: 'Medir', texto: 'O desempenho por disciplina mostra onde você está perdendo pontos.' },
    { titulo: 'Treinar', texto: 'Você ataca primeiro as disciplinas e os tópicos mais fracos, com questões comentadas.' },
    { titulo: 'Ajustar', texto: 'Com o mentor no WhatsApp, você corrige a rota conforme os seus resultados.' },
  ],
};

export const resumo = (cargo: string) =>
  `Questões inéditas comentadas alternativa por alternativa, organizadas pelo edital, simulados com correção dos seus erros, desempenho por disciplina e o mentor no seu WhatsApp. Tudo trabalhando para a sua vaga de ${cargo} na PCMG.`;

export const manifesto = {
  titulo: 'Esforço sem dado',
  tituloDourado: 'é tiro no escuro.',
  texto:
    'A maioria dos candidatos não reprova por preguiça. Reprova porque passa meses reforçando o que já sabe e deixando de lado o que derruba a nota. No Plano Tático você mede antes: o desempenho por disciplina mostra onde a nota está escapando, e é ali que você treina primeiro.',
};

export const metodo = [
  {
    titulo: 'Questões comentadas',
    texto: 'Cada alternativa explicada. O erro vira entendimento, e não só um X vermelho no gabarito.',
  },
  {
    titulo: 'Simulados com correção dos erros',
    texto: 'Simulados que mostram o que faltou em cada erro e onde focar, em vez de depender só de videoaula.',
  },
  {
    titulo: 'Medição constante',
    texto:
      'Desempenho por disciplina, questões por dia, sequência e recorde mostram se o treino está funcionando.',
  },
];

export const formatosMaterial = [
  'Questões inéditas comentadas alternativa por alternativa',
  'Questões organizadas pelos tópicos do edital',
  'Simulados completos e personalizados',
  'Correção que explica o seu erro e mostra onde focar',
  'Videoaulas em parte dos tópicos do edital',
  'Painel com desempenho por disciplina',
  'Questões por dia, sequência de dias e recorde pessoal',
  'Continuação automática de onde você parou',
];

// Em desenvolvimento: aparece separado do que é vendido, sem data e sem promessa.
export const emBreve = {
  aviso:
    'Estas funcionalidades estão em desenvolvimento, ainda sem data de lançamento, e não fazem parte do que é entregue na compra. Compre pelo que já existe hoje.',
  itens: [
    { titulo: 'Cronograma personalizado', texto: 'Plano de estudos calculado pela sua rotina e pela data da prova.' },
    { titulo: 'Revisão programada', texto: 'O conteúdo volta no momento certo, antes de você esquecer.' },
  ],
};

export const objecoesExtras = [
  {
    pergunta: 'Vale começar antes do edital?',
    resposta:
      'Vale, e é aí que a prova se decide. Quem começa antes chega ao edital com a base feita e usa as últimas semanas para afinar. Quem espera o edital começa atrasado.',
    cta: 'Calcular o meu tempo',
    href: '#calculadora',
    contagem: true,
  },
  {
    pergunta: 'E se eu só tiver 1h30 por dia?',
    resposta:
      'Dá para render. A plataforma registra quantas questões você faz por dia e a sua sequência de dias estudando. Estudar pouco todos os dias ganha de estudar muito de vez em quando, e os números mostram isso.',
    cta: 'Ver a plataforma',
    href: '#plataforma',
  },
  {
    pergunta: 'Minha rotina muda toda semana.',
    resposta:
      'Escala que troca, filho que adoece, hora extra: você entra quando dá e continua do ponto em que parou, sem perder o fio do edital. Quando a semana aperta, o mentor ajuda a reorganizar.',
    cta: 'Falar com o mentor sobre isso',
  },
];

export const naoEPraVoce = [
  'Procura atalho ou aprovação garantida',
  'Quer só assistir aula e torcer para dar certo',
  'Não está disposto a estudar todo dia, mesmo que pouco',
  'Acha que dá para aprender o edital na véspera',
  'Não aceita ver os próprios erros apontados',
];

export const ePraVoce = [
  'Quer treinar com questões feitas para a sua prova',
  'Aceita começar pelo essencial e ser constante',
  'Quer saber exatamente onde erra e por quê',
  'Quer alguém acompanhando a sua evolução de perto',
];

export const origem = [
  'As questões mostram o que a banca cobra. Os números mostram onde você está errando. O mentor ajusta o caminho quando a rotina aperta. É essa combinação que transforma horas de estudo em pontos na prova.',
];

export type ItemFaq = {
  pergunta: string;
  resposta: string;
  /** Presente = `resposta` vale só durante a cortesia; depois vale `depois` (null = a pergunta sai). */
  cortesia?: { depois: string | null };
};

// Perguntas sobre a cortesia do plano de 6 meses: saem sozinhas quando ela termina.
export const faqCortesia: ItemFaq[] = [
  {
    pergunta: 'A cortesia vale para o plano de 3 meses?',
    resposta: 'Não. Ela é exclusiva do plano de 6 meses.',
    cortesia: { depois: null },
  },
  {
    pergunta: 'Até quando posso comprar com a cortesia?',
    resposta: `A compra do plano de 6 meses precisa ser aprovada até ${cortesia.compraAte}.`,
    cortesia: { depois: null },
  },
  {
    pergunta: 'O acesso vai até a data da prova?',
    resposta: `Não necessariamente. Ele vai até ${cortesia.acessoAte}, qualquer que seja a data da prova, que ainda não foi definida.`,
    cortesia: { depois: null },
  },
  {
    pergunta: 'Já comprei o plano de 6 meses. Também recebo?',
    resposta: `Sim. Quem já comprou esse plano também tem acesso até ${cortesia.acessoAte}.`,
    cortesia: { depois: null },
  },
];

// Perguntas da pré-venda: entram no topo do FAQ enquanto ela não encerra.
export const faqPreVenda = (fase: Fase): ItemFaq[] =>
  fase === 'encerrada'
    ? []
    : [
        {
          pergunta: 'Como funciona a pré-venda?',
          resposta: `Ela vai de ${preVenda.abreExibicao} a ${preVenda.ultimoDiaExibicao}, com ${preVenda.desconto}% de desconto para quem usa o cupom ${preVenda.cupom} (veja “Como uso o cupom?”). ${explicacaoPreVenda} Você entra na plataforma assim que a compra é aprovada.`,
        },
        {
          pergunta: 'Como uso o cupom?',
          resposta: `${instrucaoCupom} O botão de compra leva ao pagamento na Hotmart, mas não aplica o cupom sozinho: se você não digitar o código, paga o preço cheio. O desconto é de ${preVenda.desconto}% e o cupom vale até ${preVenda.ultimoDiaCompleto}, às 23:59 (horário de Brasília), em todos os planos. O valor final é calculado pela Hotmart depois que você digita o código.`,
        },
        {
          pergunta: 'Quando começa a contar o prazo do meu plano?',
          resposta: `No plano de 3 meses, em ${preVenda.inicioCompleto}: vale até ${preVenda.acessoAte['3m']}, e o período antes disso não é descontado. No plano de 6 meses comprado até ${cortesia.compraAte}, o acesso começa assim que a compra é aprovada e vai até ${cortesia.acessoAte}.`,
          cortesia: {
            depois: `Para quem compra na pré-venda, em ${preVenda.inicioCompleto}. O plano de 3 meses vale até ${preVenda.acessoAte['3m']} e o de 6 meses, até ${preVenda.acessoAte['6m']}. O período antes disso não é descontado.`,
          },
        },
        {
          pergunta: 'O roteiro de estudos da Fase 1 é personalizado?',
          resposta:
            'Não. É um roteiro semanal preparado pelo mentor para cada cargo, usando o material já disponível. Cronograma personalizado está em desenvolvimento e não faz parte da oferta.',
        },
      ];

export const faqVideoaulas = {
  pergunta: 'Todos os tópicos têm videoaula?',
  resposta: `${avisoVideoaulas} As videoaulas que existem ficam na Hotmart.`,
};

export const faqTutor: ItemFaq = {
  pergunta: 'O Tutor IA substitui o mentor?',
  resposta:
    'Não. O Tutor tira dúvidas do material na hora, a qualquer momento. O mentor continua no seu WhatsApp para ajustar a rota, o ritmo e as prioridades do seu estudo.',
};

export const faq = (cargo: string, previsaoEdital: string): ItemFaq[] => [
  {
    pergunta: 'O edital da PCMG já saiu?',
    resposta: `Ainda não. O concurso foi autorizado no fim de 2026 e a previsão do edital é ${previsaoEdital}. Começar antes do edital é a vantagem: quando ele sair, as questões e a organização por tópicos são atualizadas para o edital oficial.`,
  },
  {
    pergunta: 'O que está incluído na compra?',
    resposta:
      'Questões inéditas comentadas alternativa por alternativa, organizadas pelos tópicos do edital, simulados com correção que explica os seus erros e mostra onde focar, painel de desempenho por disciplina, videoaulas em parte dos tópicos, apostilas em PDF das matérias já publicadas, Tutor IA e contato com o mentor pelo WhatsApp, pelo período do plano escolhido.',
  },
  faqVideoaulas,
  faqTutor,
  {
    pergunta: 'Qual a diferença entre os planos?',
    resposta: `Só o tempo de acesso: 3 ou 6 meses. No de 6 meses comprado até ${cortesia.compraAte}, o acesso vai até ${cortesia.acessoAte}. O conteúdo e o contato com o mentor são os mesmos nos dois.`,
    cortesia: { depois: 'Só o tempo de acesso: 3 ou 6 meses. O conteúdo e o contato com o mentor são os mesmos nos dois.' },
  },
  {
    pergunta: 'Como recebo o acesso?',
    resposta:
      'A compra é feita pela Hotmart, com um e-mail que você acesse: é para ele que vão o acesso e o link de senha. Assim que o pagamento é aprovado, você recebe nesse e-mail um link para criar a sua senha e entrar na plataforma Plano Tático. As videoaulas ficam na Hotmart.',
  },
  {
    pergunta: 'Sou iniciante. Consigo acompanhar?',
    resposta:
      'Sim. As questões são organizadas pelos tópicos do edital, então você avança por partes, e o comentário de cada alternativa ensina enquanto você treina. Na dúvida, o mentor orienta por onde começar.',
  },
  {
    pergunta: 'As funcionalidades em desenvolvimento estão incluídas?',
    resposta:
      'Não. Cronograma personalizado e revisão programada estão em desenvolvimento, sem data, e não fazem parte da oferta atual. A compra inclui o que está em "Nos dois planos você recebe".',
  },
  {
    pergunta: 'E se o conteúdo mudar quando o edital sair?',
    resposta:
      'As questões e a organização por tópicos são atualizadas conforme o edital publicado, sem custo adicional dentro do seu período de acesso.',
  },
  {
    pergunta: 'É uma assinatura mensal?',
    resposta:
      'Não. É um pagamento único, que pode ser parcelado no cartão. Não há cobrança recorrente nem renovação automática.',
  },
  {
    pergunta: 'Tem garantia?',
    resposta:
      'Sim. Você tem 7 dias a partir da compra para conhecer a mentoria e pedir o reembolso pela Hotmart, sem precisar justificar.',
  },
  {
    pergunta: 'A mentoria garante a aprovação?',
    resposta: `Não, e desconfie de quem garante. O que o Plano Tático oferece é treino direcionado, medição do seu desempenho e acompanhamento para você chegar à prova de ${cargo} no seu melhor nível.`,
  },
  {
    pergunta: 'A mentoria tem vínculo com a PCMG?',
    resposta:
      'Não. O Plano Tático é uma mentoria independente de preparação para concursos, sem qualquer vínculo com a Polícia Civil de Minas Gerais.',
  },
];

// Comparativo: descrições genéricas e justas de cada caminho ("em geral").
export const comparativo = {
  colunas: ['Estudar sozinho', 'Cursinho tradicional', 'Plano Tático'] as const,
  linhas: [
    {
      criterio: 'Questões',
      valores: ['Soltas, de fontes variadas', 'Banco genérico, muitas vezes de outras bancas', 'Inéditas, no estilo da prova, organizadas pelo edital'],
    },
    {
      criterio: 'Correção dos erros',
      valores: ['Você descobre no gabarito', 'Gabarito, às vezes comentado', 'Comentário em cada alternativa, certa e errada'],
    },
    {
      criterio: 'Desempenho',
      valores: ['Planilha, quando dá', 'Relatório geral, igual para todos', 'Por disciplina, com sequência e recorde'],
    },
    {
      criterio: 'Simulados e erros',
      valores: [
        'Você corrige sozinho, sem apoio para achar o padrão dos erros',
        'Simulado com correção igual para todos',
        'Simulados com correção que explica o erro e mostra onde focar',
      ],
    },
    {
      criterio: 'Dúvidas',
      valores: ['Grupos e fóruns', 'Fórum ou plantão marcado', 'Mentor no WhatsApp'],
    },
    {
      criterio: 'Foco',
      valores: ['Vários concursos ao mesmo tempo', 'Turmas para vários concursos', 'Só a PCMG e o seu cargo'],
    },
  ],
};

// Telas reais da área do aluno (capturas mobile, tema escuro, do projeto da plataforma).
// src vazio = moldura "tela em breve".
// questao-escuro.webp (05/12/2026): renderizada com o HTML e o CSS compilado da própria área do aluno
// (Mentoria/app/dist), com a questão de cadeia de custódia aprovada pelo Tales. Trocar pela captura
// feita na plataforma quando a questão estiver cadastrada lá (prompt entregue ao agente da plataforma).
export const telasPlataforma = [
  {
    src: '/planotatico/telas/inicio-escuro.webp',
    titulo: 'Página inicial',
    texto: 'Questões por dia na última semana, sequência de dias, recorde, desempenho por disciplina e o ponto onde você parou.',
  },
  {
    src: '/planotatico/telas/questao-escuro.webp',
    titulo: 'Tela da questão',
    texto: 'Enunciado, alternativas e, depois de responder, o comentário de cada uma delas.',
  },
];

// Destaque do Tutor IA, abaixo das telas. No ar para as três carreiras desde dez/2026.
// Não prometer que ele responde sobre tudo nem que acerta sempre; os limites de uso são os da plataforma.
export const tutorIA = {
  selo: 'Novo',
  titulo: 'Tutor IA:',
  tituloDourado: 'tire a dúvida na hora',
  texto:
    'Pergunte com as suas palavras. O Tutor responde pelo material da sua mentoria e mostra de qual capítulo saiu a resposta.',
  itens: [
    'Responde pelas apostilas do seu cargo e pelo edital previsto',
    'Mostra a fonte: um toque abre a apostila na parte certa',
    'Conhece o seu desempenho e aponta os erros que você mais repete',
    'Até 20 perguntas por dia',
  ],
  observacao:
    'Até 300 perguntas a cada 30 dias. Responde sobre as matérias que já têm apostila publicada. As respostas são geradas por inteligência artificial e podem conter erros: a apostila e o edital são a referência.',
  video: '/planotatico/telas/tutor-escuro.mp4',
  capa: '/planotatico/telas/tutor-escuro.webp',
  alt: 'Tutor IA na área do aluno do Plano Tático: pergunta sobre cadeia de custódia e a resposta do Tutor',
};

// Perguntas da página de entrada (/mentoria-pcmg). Escritas para quem ainda não escolheu a carreira;
// redação diferente do FAQ das páginas de cargo, para as páginas não repetirem o mesmo texto.
export const faqHub = (previsaoEdital: string) => [
  faqVideoaulas,
  faqTutor,
  {
    pergunta: 'Qual carreira devo escolher?',
    resposta:
      'Depende da sua formação e do que você quer da carreira. Cada cargo tem requisitos próprios de escolaridade, definidos no edital: Médico-Legista, por exemplo, exige formação em Medicina. Se estiver em dúvida, chame o mentor no WhatsApp antes de comprar.',
  },
  {
    pergunta: 'A mentoria é a mesma para os três cargos?',
    resposta:
      'O método é o mesmo; o conteúdo, não. Cada carreira tem a própria mentoria, com as disciplinas e as questões daquele cargo e preço próprio. Comprar a mentoria de um cargo não libera a de outro.',
  },
  {
    pergunta: 'Vale começar antes do edital?',
    resposta: `Vale. O concurso já foi autorizado e o edital está previsto para ${previsaoEdital}. Quem chega ao edital com a base pronta usa o tempo depois dele para revisar, não para correr atrás. Quando o edital sair, a organização por tópicos é atualizada para o texto oficial.`,
  },
  {
    pergunta: 'Como funciona o pagamento?',
    resposta:
      'Pela Hotmart, em pagamento único, à vista ou parcelado no cartão em até 12 vezes sem juros. Não há mensalidade nem renovação automática. Com o pagamento aprovado, o acesso chega no e-mail usado na compra, por isso use um e-mail que você acesse.',
  },
  {
    pergunta: 'E se eu me arrepender?',
    resposta: 'Você tem 7 dias a partir da compra para pedir o reembolso pela Hotmart, sem precisar explicar o motivo.',
  },
  {
    pergunta: 'O Plano Tático é ligado à PCMG?',
    resposta:
      'Não. É uma mentoria independente de preparação para concursos, sem vínculo com a Polícia Civil de Minas Gerais.',
  },
];
