// Dados específicos de cada cargo. As 3 páginas de vendas usam os mesmos componentes
// e mudam só o que está aqui.

export type CargoSlug = 'investigador' | 'perito-criminal' | 'medico-legista';

export type Cargo = {
  slug: CargoSlug;
  nome: string; // como aparece em títulos
  nomeOficial: string;
  vagas: number;
  videoUrl: string; // URL de embed (YouTube/Vimeo). Vazio = espaço reservado.
  arquivosGratuitos: { titulo: string; url: string }[];
  carreira: {
    vencimentoInicial: number;
    vencimentoNota: string;
    teto: number | null; // null = card de topo de carreira não aparece
  };
  // Disciplinas mostradas em "Conheça o material" e usadas no painel de demonstração.
  materias: string[];
  materiasConfirmadas: boolean; // false = aviso de que a lista será atualizada com o edital
  // Etapas do concurso (referência do último edital). Vazio = seção não aparece.
  etapas: { titulo: string; texto: string }[];
};

// Fontes da remuneração (dez/2026):
// - Investigador: R$ 5.620,58 = R$ 5.332,62 (edital 2024) + revisão de 5,4% (Lei 25.804/2026).
// - Perito Criminal e Médico-Legista: R$ 12.170,61 de vencimento básico (R$ 11.547,07 do
//   Edital FGV 03/2024 + 5,4%) com os 40% incorporados = R$ 17.038,84 (valor informado pelo Tales).
// - Benefícios (iguais para todos os cargos): vale-alimentação de até R$ 1.650/mês (conforme
//   dias trabalhados e metas) + fardamento de R$ 8.992,92/ano (4 parcelas de R$ 2.248,23),
//   rateado em R$ 749,41/mês. Total: até R$ 2.399,41/mês.

export const beneficios = {
  valeAlimentacao: 1650,
  fardamentoAnual: 8992.92,
  fardamentoParcelas: 4,
  fardamentoParcela: 2248.23,
  fardamentoMensal: 749.41,
  totalMensal: 2399.41,
  outros: [
    { titulo: '13º salário', texto: 'Remuneração extra todo fim de ano, como em qualquer cargo efetivo.' },
    { titulo: 'Aposentadoria diferenciada', texto: 'Regras próprias de aposentadoria da carreira policial.' },
    { titulo: 'Porte de arma em todo o país', texto: 'Direito da carreira policial, válido também fora do horário de trabalho, dentro das regras da lei.' },
    { titulo: 'Estabilidade', texto: 'Garantida depois de 3 anos de efetivo exercício e do estágio probatório concluído.' },
  ],
} as const;

const arquivosPadrao = [
  { titulo: 'Edital verticalizado', url: '' },
  { titulo: 'Última prova da PCMG', url: '' },
  { titulo: 'Último edital', url: '' },
  { titulo: 'PDF da apresentação', url: '' },
];

export const cargos: Record<CargoSlug, Cargo> = {
  investigador: {
    slug: 'investigador',
    nome: 'Investigador',
    nomeOficial: 'Investigador de Polícia',
    vagas: 2403,
    videoUrl: 'https://www.youtube.com/embed/Xj0_-isKXa8',
    arquivosGratuitos: arquivosPadrao,
    carreira: {
      vencimentoInicial: 5620.58,
      vencimentoNota: 'Valor bruto de 2026',
      teto: 17148.58,
    },
    materias: [
      'Direito Penal',
      'Direito Processual Penal',
      'Língua Portuguesa',
      'Direito Constitucional',
      'Direito Administrativo',
      'Legislação Penal Extravagante',
      'Direitos Humanos',
      'Medicina Legal',
      'Criminologia',
      'Lei Orgânica da PCMG',
      'Raciocínio Lógico-Matemático',
      'Noções de Informática',
    ],
    materiasConfirmadas: true,
    etapas: [
      { titulo: 'Prova de conhecimentos', texto: 'A etapa que mais elimina. É aqui que o treino com questões comentadas faz diferença.' },
      { titulo: 'Exames biomédicos e biofísicos', texto: 'Orientação sobre o que é cobrado para você chegar preparado, sem surpresa.' },
      { titulo: 'Avaliação psicológica', texto: 'O que esperar da etapa e como se apresentar com tranquilidade.' },
      { titulo: 'Prova de títulos', texto: 'Como organizar os documentos que podem somar pontos.' },
      { titulo: 'Investigação social', texto: 'O que é analisado e quais cuidados tomar desde já.' },
    ],
  },

  'perito-criminal': {
    slug: 'perito-criminal',
    nome: 'Perito Criminal',
    nomeOficial: 'Perito Criminal',
    vagas: 144,
    videoUrl: 'https://www.youtube.com/embed/Xj0_-isKXa8',
    arquivosGratuitos: arquivosPadrao,
    carreira: {
      vencimentoInicial: 17038.84,
      vencimentoNota: 'Vencimento básico de R$ 12.170,61 com os 40% incorporados',
      teto: null,
    },
    materias: [
      'Criminalística',
      'Direito Processual Penal',
      'Língua Portuguesa',
      'Direito Penal',
      'Medicina Legal',
      'Direito Constitucional',
      'Direito Administrativo',
      'Química Forense',
      'Física Aplicada',
      'Biologia Forense',
    ],
    materiasConfirmadas: false,
    etapas: [],
  },

  'medico-legista': {
    slug: 'medico-legista',
    nome: 'Médico-Legista',
    nomeOficial: 'Médico-Legista',
    vagas: 33,
    videoUrl: 'https://www.youtube.com/embed/Xj0_-isKXa8',
    arquivosGratuitos: arquivosPadrao,
    carreira: {
      vencimentoInicial: 17038.84,
      vencimentoNota: 'Vencimento básico de R$ 12.170,61 com os 40% incorporados',
      teto: null,
    },
    materias: [
      'Medicina Legal',
      'Direito Processual Penal',
      'Língua Portuguesa',
      'Tanatologia Forense',
      'Traumatologia Forense',
      'Toxicologia Forense',
      'Sexologia Forense',
      'Direito Penal',
      'Direito Constitucional',
      'Direito Administrativo',
    ],
    materiasConfirmadas: false,
    etapas: [],
  },
};

// Ordem dos cards no Hub.
export const ordemHub: CargoSlug[] = ['perito-criminal', 'medico-legista', 'investigador'];

export const formatarNumero = (n: number) => n.toLocaleString('pt-BR');
