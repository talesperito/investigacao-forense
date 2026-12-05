// ÚNICO lugar onde ficam preços e links de checkout da mentoria.
// Valor null = a página mostra "valor em breve". Parcelamento: sempre 12x.
// checkoutUrl vazio = o botão leva para o WhatsApp com o plano escolhido na mensagem.

import type { CargoSlug } from './cargos';

export type Plano = {
  id: '3m' | '6m';
  nome: string;
  meses: number;
  resumo: string;
  selo?: string;
  precoVista: number | null;
  parcelamento: { vezes: number; valorParcela: number } | null;
  checkoutUrl: string;
};

type Valores = { vista: number; parcela: number };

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
    },
  ];
}

// Perito Criminal e Médico-Legista têm os mesmos valores.
const peritoMedico = planos({ vista: 537, parcela: 44.75 }, { vista: 597, parcela: 49.75 });

export const pricing: Record<CargoSlug, Plano[]> = {
  investigador: planos({ vista: 417, parcela: 34.75 }, { vista: 537, parcela: 44.75 }),
  'perito-criminal': peritoMedico,
  'medico-legista': peritoMedico,
};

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
