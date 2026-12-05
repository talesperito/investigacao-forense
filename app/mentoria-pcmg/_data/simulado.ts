// Mini simulado da página de vendas: demonstra a correção comentada.
// TODO (Tales): revisar e aprovar as questões e explicações antes do lançamento.

export type Alternativa = { letra: string; texto: string; explicacao: string };
export type Questao = {
  disciplina: string;
  enunciado: string;
  correta: string;
  alternativas: Alternativa[];
  assunto: string; // assunto que iria para a revisão
};

export const simulado: Questao[] = [
  {
    disciplina: 'Direito Processual Penal',
    assunto: 'Inquérito policial',
    enunciado: 'Sobre o inquérito policial, é correto afirmar:',
    correta: 'C',
    alternativas: [
      {
        letra: 'A',
        texto: 'A autoridade policial pode mandar arquivar os autos quando não houver indícios de autoria.',
        explicacao:
          'O art. 17 do CPP proíbe a autoridade policial de mandar arquivar autos de inquérito. A armadilha é confundir o motivo do arquivamento com quem tem competência para arquivar.',
      },
      {
        letra: 'B',
        texto: 'O inquérito é indispensável para o oferecimento da denúncia.',
        explicacao:
          'O inquérito é dispensável: se o Ministério Público já tiver elementos suficientes, pode oferecer a denúncia sem ele (CPP, art. 39, § 5º).',
      },
      {
        letra: 'C',
        texto: 'Estando o indiciado preso, o inquérito deve terminar em 10 dias.',
        explicacao: 'Correto. O art. 10 do CPP fixa 10 dias para indiciado preso e 30 dias para indiciado solto.',
      },
      {
        letra: 'D',
        texto: 'O inquérito é um procedimento contraditório, com ampla defesa obrigatória.',
        explicacao:
          'O inquérito é procedimento inquisitivo. Contraditório e ampla defesa plenos são garantias da ação penal, não da fase investigativa.',
      },
    ],
  },
  {
    disciplina: 'Direito Constitucional',
    assunto: 'Inviolabilidade do domicílio',
    enunciado:
      'Segundo a Constituição Federal, a casa é asilo inviolável do indivíduo. Sem o consentimento do morador, é possível entrar nela:',
    correta: 'B',
    alternativas: [
      {
        letra: 'A',
        texto: 'a qualquer hora, por determinação judicial.',
        explicacao:
          'A determinação judicial só autoriza a entrada durante o dia (CF, art. 5º, XI). O detalhe do horário é o que a banca costuma explorar.',
      },
      {
        letra: 'B',
        texto: 'em caso de flagrante delito, a qualquer hora.',
        explicacao:
          'Correto. Flagrante delito, desastre e prestação de socorro autorizam a entrada de dia ou de noite (CF, art. 5º, XI).',
      },
      {
        letra: 'C',
        texto: 'durante a noite, por ordem escrita do delegado de polícia.',
        explicacao: 'A Constituição não prevê ordem do delegado. Fora das exceções, só ordem judicial, e apenas durante o dia.',
      },
      {
        letra: 'D',
        texto: 'somente durante o dia, em qualquer hipótese.',
        explicacao: 'Em flagrante, desastre ou socorro, a entrada é permitida também à noite.',
      },
    ],
  },
  {
    disciplina: 'Direito Penal',
    assunto: 'Excludentes de ilicitude',
    enunciado: 'São causas de exclusão da ilicitude previstas no art. 23 do Código Penal:',
    correta: 'A',
    alternativas: [
      {
        letra: 'A',
        texto: 'estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.',
        explicacao: 'Correto. São exatamente as quatro hipóteses do art. 23 do CP.',
      },
      {
        letra: 'B',
        texto: 'legítima defesa, coação moral irresistível e obediência hierárquica.',
        explicacao:
          'Coação moral irresistível e obediência hierárquica estão no art. 22 e excluem a culpabilidade, não a ilicitude.',
      },
      {
        letra: 'C',
        texto: 'erro de tipo e estado de necessidade.',
        explicacao: 'O erro de tipo (art. 20) exclui o dolo. Ele atua no fato típico, não na ilicitude.',
      },
      {
        letra: 'D',
        texto: 'embriaguez completa por caso fortuito e legítima defesa.',
        explicacao: 'A embriaguez completa por caso fortuito (art. 28, § 1º) isenta de pena por afastar a culpabilidade.',
      },
    ],
  },
  {
    disciplina: 'Língua Portuguesa',
    assunto: 'Crase',
    enunciado: 'Assinale a alternativa em que o acento grave está empregado corretamente:',
    correta: 'A',
    alternativas: [
      {
        letra: 'A',
        texto: 'O investigador chegou à delegacia às 8h.',
        explicacao: 'Correto. "Chegar a" + "a delegacia" e a indicação de horas exata pedem crase.',
      },
      {
        letra: 'B',
        texto: 'Ele começou à estudar ontem.',
        explicacao: 'Não há crase antes de verbo: o "a" é só preposição.',
      },
      {
        letra: 'C',
        texto: 'Entreguei o relatório à ele.',
        explicacao: 'Não há crase antes de pronome pessoal, porque ele não admite artigo.',
      },
      {
        letra: 'D',
        texto: 'Fomos à pé até o local do crime.',
        explicacao: '"A pé" é locução com palavra masculina, sem artigo feminino. Logo, sem crase.',
      },
    ],
  },
];
