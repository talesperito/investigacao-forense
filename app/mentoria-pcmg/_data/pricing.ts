// ÚNICO lugar onde ficam preços e links de checkout da mentoria.
// Valor null = a página mostra "valor em breve". Parcelamento: sempre 12x.
// checkoutUrl vazio = o botão leva para o WhatsApp com o plano escolhido na mensagem.
// Links de CHECKOUT da Hotmart (pay.hotmart.com/...?off=...), não a página de vendas dela: o visitante
// já viu a oferta na LP. São 6 links: 3 cargos × 2 planos (preço normal). Na pré-venda, a LP acrescenta
// o cupom (ver `cupomDaPreVenda` em preVenda.ts); não há ofertas separadas.

import type { CargoSlug } from './cargos';
import { comCupom, preVenda, type Fase } from './preVenda';

export type Plano = {
  id: '3m' | '6m';
  nome: string;
  meses: number;
  resumo: string;
  selo?: string;
  precoVista: number | null;
  parcelamento: { vezes: number; valorParcela: number } | null;
  checkoutUrl: string;
  /** Preço com desconto (decisão de 08/12/2026): à vista = 12 × parcela. */
  preVenda: { vista: number; parcela: number };
};

/** Plano já com o preço que vale na data. */
export type PlanoVigente = Plano & {
  /** Preço normal, cobrado depois da pré-venda (aparece riscado nela); null fora dela. */
  parcelaDepois: number | null;
  vistaDepois: number | null;
  /** Fim do acesso para quem compra na pré-venda; null fora dela. */
  acessoAte: string | null;
};

type Valores = { vista: number; parcela: number; pre: number };
/** Links de checkout do cargo: um por plano. */
type LinksDoCargo = { tres: string; seis: string };

// TODO: colar os 6 links da Hotmart (Perito Criminal e Médico-Legista são produtos separados).
const linksVazios = (): LinksDoCargo => ({ tres: '', seis: '' });

const precoPreVenda = (parcela: number) => ({
  parcela,
  vista: Math.round(parcela * 1200) / 100,
});

function planos(tres: Valores, seis: Valores, links: LinksDoCargo): Plano[] {
  return [
    {
      id: '3m',
      nome: '3 meses de acesso',
      meses: 3,
      resumo: 'Ritmo acelerado para quem quer encarar a reta final em sprint.',
      precoVista: tres.vista,
      parcelamento: { vezes: 12, valorParcela: tres.parcela },
      checkoutUrl: links.tres,
      preVenda: precoPreVenda(tres.pre),
    },
    {
      id: '6m',
      nome: '6 meses de acesso',
      meses: 6,
      resumo: 'Tempo para treinar o edital inteiro com calma e constância.',
      selo: 'Recomendado',
      precoVista: seis.vista,
      parcelamento: { vezes: 12, valorParcela: seis.parcela },
      checkoutUrl: links.seis,
      preVenda: precoPreVenda(seis.pre),
    },
  ];
}

// Perito Criminal e Médico-Legista têm os mesmos valores, mas cada um tem os seus links.
const valoresPeritoMedico = [
  { vista: 496.92, parcela: 41.41, pre: 28.99 },
  { vista: 597, parcela: 49.75, pre: 34.83 },
] as const;

export const pricing: Record<CargoSlug, Plano[]> = {
  investigador: planos({ vista: 417, parcela: 34.75, pre: 24.33 }, { vista: 537, parcela: 44.75, pre: 31.33 }, linksVazios()),
  'perito-criminal': planos(...valoresPeritoMedico, linksVazios()),
  'medico-legista': planos(...valoresPeritoMedico, linksVazios()),
};

export function planosVigentes(slug: CargoSlug, fase: Fase): PlanoVigente[] {
  return pricing[slug].map((p) => {
    if (fase === 'encerrada') return { ...p, parcelaDepois: null, vistaDepois: null, acessoAte: null };
    return {
      ...p,
      precoVista: p.preVenda.vista,
      parcelamento: { vezes: 12, valorParcela: p.preVenda.parcela },
      // Antes da abertura, ou sem cupom definido, não há checkout: o botão leva ao WhatsApp.
      checkoutUrl: fase === 'aberta' ? comCupom(p.checkoutUrl) : '',
      parcelaDepois: p.parcelamento?.valorParcela ?? null,
      vistaDepois: p.precoVista,
      acessoAte: preVenda.acessoAte[p.id],
    };
  });
}

// O que está incluso em todos os planos (checklist abaixo dos cards).
export const inclusoEmTodos = [
  'Questões inéditas comentadas alternativa por alternativa',
  'Questões organizadas pelos tópicos do edital',
  'Videoaulas ligadas aos tópicos do edital',
  'Painel de desempenho por disciplina',
  'Contato direto com o mentor pelo WhatsApp',
  'Atualização para o edital oficial quando ele sair',
];

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatarBRL = (valor: number) => brl.format(valor);
