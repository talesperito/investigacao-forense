// Pré-venda da mentoria (decisão de 08/12/2026). ÚNICO lugar das datas.
// A página muda sozinha conforme a data (o layout revalida de hora em hora):
//   antes     → mostra os preços de pré-venda e "abre em 18/12" (botão vai para o WhatsApp)
//   aberta    → preços e checkout de pré-venda
//   encerrada → preços e checkout normais; o cronograma some
//
// ATENÇÃO: a plataforma precisa contar o prazo do acesso a partir de `inicioCompleto`
// para quem compra na pré-venda, e a Hotmart precisa ter as ofertas com os mesmos preços.

export const preVenda = {
  desconto: 30,
  abre: '2026-12-18T00:00:00-03:00',
  fecha: '2027-02-01T00:00:00-03:00', // primeiro instante já fora da pré-venda
  abreExibicao: '18/12',
  ultimoDiaExibicao: '31/01',
  inicioCompleto: '01/02',
  acessoAte: { '3m': '30/04/2027', '6m': '31/07/2027' },
} as const;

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
