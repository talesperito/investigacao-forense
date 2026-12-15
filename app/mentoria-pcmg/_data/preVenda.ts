// Pré-venda da mentoria (decisão de 08/12/2026). ÚNICO lugar das datas.
// A página muda sozinha conforme a data (o layout revalida de hora em hora):
//   antes     → mostra os preços de pré-venda e "abre em 18/12" (botão vai para o WhatsApp)
//   aberta    → preços e checkout de pré-venda
//   encerrada → preços e checkout normais; o cronograma some
//
// ATENÇÃO: a plataforma precisa contar o prazo do acesso a partir de `inicioCompleto`
// para quem compra na pré-venda, e a Hotmart precisa ter as ofertas com os mesmos preços.

// CUPOM DA PRÉ-VENDA (Hotmart): o Tales cria um cupom de 30%, válido até 31/01/2027, e a LP o aplica
// no link de checkout. Enquanto `cupom` estiver vazio, os botões da pré-venda NÃO vão para a Hotmart
// (levam ao WhatsApp), para ninguém comprar a preço cheio sob um banner de desconto.
export const cupomDaPreVenda = ''; // TODO: código do cupom, ex.: 'PLANO30'

export const preVenda = {
  desconto: 30,
  abre: '2026-12-18T00:00:00-03:00',
  fecha: '2027-02-01T00:00:00-03:00', // primeiro instante já fora da pré-venda
  abreExibicao: '18/12',
  ultimoDiaExibicao: '31/01',
  inicioCompleto: '01/02',
  acessoAte: { '3m': '30/04/2027', '6m': '31/07/2027' },
} as const;

/** Link de checkout com o cupom aplicado (parâmetro `offDiscount` da Hotmart). */
export function comCupom(urlCheckout: string, cupom: string = cupomDaPreVenda): string {
  if (!urlCheckout || !cupom) return '';
  const url = new URL(urlCheckout);
  url.searchParams.set('offDiscount', cupom);
  return url.toString();
}

export type Fase = 'antes' | 'aberta' | 'encerrada';

export function faseDaPreVenda(agora: Date = new Date()): Fase {
  if (agora.getTime() >= Date.parse(preVenda.fecha)) return 'encerrada';
  return agora.getTime() >= Date.parse(preVenda.abre) ? 'aberta' : 'antes';
}

/** Frase curta usada nos selos do topo e dos planos. */
export function chamadaDaPreVenda(fase: Fase): string {
  if (fase === 'antes') return `Pré-venda com ${preVenda.desconto}% de desconto abre em ${preVenda.abreExibicao}`;
  return `Pré-venda aberta: ${preVenda.desconto}% de desconto até ${preVenda.ultimoDiaExibicao}`;
}
