// ÚNICO lugar onde ficam preços e links de checkout da mentoria.
// Valor null = a página mostra "valor em breve". Parcelamento: sempre 12x sem juros.
// checkoutUrl vazio = o botão leva para o WhatsApp com o plano escolhido na mensagem (só se faltar o link).
// Links de pagamento da Hotmart (pay.hotmart.com/...): 6 links, 3 cargos × 2 planos, preço cheio.
// Use-os EXATAMENTE como estão, sem parâmetros: o link não aplica o cupom. Na pré-venda o comprador
// digita o cupom no checkout (ver `preVenda` em preVenda.ts); não há ofertas separadas.

import type { CargoSlug } from './cargos';
import { preVenda, type Fase } from './preVenda';

export type Plano = {
  id: '3m' | '6m';
  nome: string;
  meses: number;
  resumo: string;
  selo?: string;
  precoVista: number | null;
  parcelamento: { vezes: number; valorParcela: number } | null;
  checkoutUrl: string;
  /** Valor APROXIMADO com o cupom da pré-venda (quem calcula o valor final é a Hotmart, no checkout). */
  comCupom: { vista: number; parcela: number };
};

/** Plano já com o que vale na data. `precoVista` e `parcelamento` são sempre o preço cheio. */
export type PlanoVigente = Plano & {
  /** Valores com o cupom, só durante a pré-venda; null fora dela. */
  cupom: { vista: number; parcela: number } | null;
  /** Fim do acesso para quem compra na pré-venda; null fora dela. */
  acessoAte: string | null;
};

type Valores = { vista: number; parcela: number };
/** Links de checkout do cargo: um por plano. */
type LinksDoCargo = { tres: string; seis: string };

// Perito Criminal e Médico-Legista são produtos separados da Hotmart, com links próprios.
const links: Record<CargoSlug, LinksDoCargo> = {
  investigador: { tres: 'https://pay.hotmart.com/R109004382X', seis: 'https://pay.hotmart.com/G109017238W' },
  'perito-criminal': { tres: 'https://pay.hotmart.com/J109017469S', seis: 'https://pay.hotmart.com/U109017690F' },
  'medico-legista': { tres: 'https://pay.hotmart.com/X109017974B', seis: 'https://pay.hotmart.com/V109018232H' },
};

/** Valor aproximado com o cupom: desconto sobre o preço cheio; parcela = valor / 12. */
const comDesconto = (vistaCheia: number) => {
  const vista = Math.round(vistaCheia * (100 - preVenda.desconto)) / 100;
  return { vista, parcela: Math.round((vista / 12) * 100) / 100 };
};

function planos(tres: Valores, seis: Valores, urls: LinksDoCargo): Plano[] {
  return [
    {
      id: '3m',
      nome: '3 meses de acesso',
      meses: 3,
      resumo: 'Ritmo acelerado para quem quer encarar a reta final em sprint.',
      precoVista: tres.vista,
      parcelamento: { vezes: 12, valorParcela: tres.parcela },
      checkoutUrl: urls.tres,
      comCupom: comDesconto(tres.vista),
    },
    {
      id: '6m',
      nome: '6 meses de acesso',
      meses: 6,
      resumo: 'Tempo para treinar o edital inteiro com calma e constância.',
      selo: 'Recomendado',
      precoVista: seis.vista,
      parcelamento: { vezes: 12, valorParcela: seis.parcela },
      checkoutUrl: urls.seis,
      comCupom: comDesconto(seis.vista),
    },
  ];
}

// Perito Criminal e Médico-Legista têm os mesmos valores, mas cada um tem os seus links.
const valoresPeritoMedico = [
  { vista: 496.92, parcela: 41.41 },
  { vista: 597, parcela: 49.75 },
] as const;

export const pricing: Record<CargoSlug, Plano[]> = {
  investigador: planos({ vista: 417, parcela: 34.75 }, { vista: 537, parcela: 44.75 }, links.investigador),
  'perito-criminal': planos(...valoresPeritoMedico, links['perito-criminal']),
  'medico-legista': planos(...valoresPeritoMedico, links['medico-legista']),
};

export function planosVigentes(slug: CargoSlug, fase: Fase): PlanoVigente[] {
  return pricing[slug].map((p) => {
    if (fase === 'encerrada') return { ...p, cupom: null, acessoAte: null };
    return {
      ...p,
      cupom: p.comCupom,
      // O botão vai SEMPRE à Hotmart, sem parâmetros (a data da pré-venda só muda os textos, não o link).
      checkoutUrl: p.checkoutUrl,
      acessoAte: preVenda.acessoAte[p.id],
    };
  });
}

// Frase curta junto do preço, nos planos das três carreiras e nos cartões da página de entrada.
// No dia do reajuste: mude os valores em `pricing` e deixe este texto vazio ('') para a frase sair.
export const avisoDePreco: string = 'Preço promocional de lançamento';

// O que está incluso em todos os planos (checklist abaixo dos cards).
export const inclusoEmTodos = [
  'Questões inéditas comentadas alternativa por alternativa',
  'Questões organizadas pelos tópicos do edital',
  'Simulados completos e personalizados',
  'Correção que explica o seu erro e mostra onde focar',
  'Videoaulas em parte dos tópicos do edital',
  'Painel de desempenho por disciplina',
  'Apostilas em PDF das matérias já publicadas',
  'Tutor IA: tira dúvidas pelas apostilas e pelo edital previsto, com a fonte da resposta',
  'Contato direto com o mentor pelo WhatsApp',
  'Atualização para o edital oficial quando ele sair',
];

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatarBRL = (valor: number) => brl.format(valor);
