// ÚNICO lugar onde ficam preços e links de checkout da mentoria.
// Valor null = a página mostra "valor em breve". Parcelamento: sempre 12x.
// checkoutUrl vazio = o botão leva para o WhatsApp com o plano escolhido na mensagem.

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
  /** Preço com desconto (decisão de 08/12/2026): à vista = 12 × parcela. */
  preVenda: { vista: number; parcela: number; checkoutUrl: string };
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

const precoPreVenda = (parcela: number) => ({
  parcela,
  vista: Math.round(parcela * 1200) / 100,
  checkoutUrl: '', // TODO: link do checkout da oferta de pré-venda
});

function planos(tres: Valores, seis: Valores): Plano[] {
  return [
    {
      id: '3m',
      nome: '3 meses de acesso',
      meses: 3,
      resumo: 'Ritmo acelerado para quem quer encarar a reta final em sprint.',
      precoVista: tres.vista,
      parcelamento: { vezes: 12, valorParcela: tres.parcela },
      checkoutUrl: '', // TODO: link do checkout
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
      checkoutUrl: '', // TODO: link do checkout
      preVenda: precoPreVenda(seis.pre),
    },
  ];
}

// Perito Criminal e Médico-Legista têm os mesmos valores.
const peritoMedico = planos({ vista: 496.92, parcela: 41.41, pre: 28.99 }, { vista: 597, parcela: 49.75, pre: 34.83 });

export const pricing: Record<CargoSlug, Plano[]> = {
  investigador: planos({ vista: 417, parcela: 34.75, pre: 24.33 }, { vista: 537, parcela: 44.75, pre: 31.33 }),
  'perito-criminal': peritoMedico,
  'medico-legista': peritoMedico,
};

export function planosVigentes(slug: CargoSlug, fase: Fase): PlanoVigente[] {
  return pricing[slug].map((p) => {
    if (fase === 'encerrada') return { ...p, parcelaDepois: null, vistaDepois: null, acessoAte: null };
    return {
      ...p,
      precoVista: p.preVenda.vista,
      parcelamento: { vezes: 12, valorParcela: p.preVenda.parcela },
      // Antes da abertura não há checkout: o botão leva ao WhatsApp.
      checkoutUrl: fase === 'aberta' ? p.preVenda.checkoutUrl : '',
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
