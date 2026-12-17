// Pré-venda da mentoria. ÚNICO lugar do desconto, do código do cupom e das datas.
// Para ENCERRAR ou MUDAR (depois de 31/01/2027): edite só o objeto `config` abaixo.
//   - desconto  → percentual mostrado na página e usado para calcular os valores aproximados
//   - cupom     → código que o comprador digita no checkout da Hotmart
//   - abre/fecha→ janela de validade; `fecha` é o primeiro instante FORA da pré-venda
// Os textos de data da página (17/12, 31/01, 31/01/2027, 01/02) são derivados de `abre` e `fecha`.
//
// A página muda sozinha conforme a data (o layout revalida de hora em hora, então a troca pode
// atrasar até 1 hora):
//   antes     → mostra o aviso "abre em ..." (botão vai para o WhatsApp)
//   aberta    → valores com cupom e botões de compra (links da Hotmart, SEM parâmetros)
//   encerrada → preço cheio, botões de compra, sem cupom e sem cronograma
//
// O CUPOM É DIGITADO PELO COMPRADOR no campo "Cupom de desconto" do checkout. O link da Hotmart
// não aplica o cupom sozinho (testado em compra real): não acrescente parâmetro de cupom na URL.
// A Hotmart precisa ter o mesmo cupom (código, %, validade, 6 produtos) cadastrado.
//
// ATENÇÃO: a plataforma precisa contar o prazo do acesso a partir de 01/02 para quem compra antes.

const config = {
  desconto: 20,
  cupom: 'PREVENDA',
  abre: '2026-12-17T00:00:00-03:00',
  fecha: '2027-02-01T00:00:00-03:00', // o cupom vale até 31/01/2027, 23:59 (Brasília)
  acessoAte: { '3m': '01/05/2027', '6m': '01/08/2027' }, // fim do acesso de quem compra na pré-venda
} as const;

const fuso = 'America/Sao_Paulo';
const diaMes = new Intl.DateTimeFormat('pt-BR', { timeZone: fuso, day: '2-digit', month: '2-digit' });
const diaMesAno = new Intl.DateTimeFormat('pt-BR', { timeZone: fuso, day: '2-digit', month: '2-digit', year: 'numeric' });
// Último dia com o cupom válido = 1 minuto antes de `fecha`.
const ultimoInstante = new Date(Date.parse(config.fecha) - 60_000);

export const preVenda = {
  ...config,
  abreExibicao: diaMes.format(new Date(config.abre)), // 17/12
  ultimoDiaExibicao: diaMes.format(ultimoInstante), // 31/01
  ultimoDiaCompleto: diaMesAno.format(ultimoInstante), // 31/01/2027
  inicioCompleto: diaMes.format(new Date(config.fecha)), // 01/02
} as const;

/** Frase de instrução do cupom, repetida perto dos botões, no FAQ e na seção de preços. */
export const instrucaoCupom = `Digite o cupom ${preVenda.cupom} no campo “Cupom de desconto” na hora do pagamento.`;

export type Fase = 'antes' | 'aberta' | 'encerrada';

export function faseDaPreVenda(agora: Date = new Date()): Fase {
  if (agora.getTime() >= Date.parse(preVenda.fecha)) return 'encerrada';
  return agora.getTime() >= Date.parse(preVenda.abre) ? 'aberta' : 'antes';
}

/** Frase curta usada nos selos do topo e dos planos. */
export function chamadaDaPreVenda(fase: Fase): string {
  if (fase === 'antes') {
    return `Pré-venda abre em ${preVenda.abreExibicao}: ${preVenda.desconto}% de desconto com o cupom ${preVenda.cupom}`;
  }
  return `Pré-venda aberta: ${preVenda.desconto}% de desconto com o cupom ${preVenda.cupom} até ${preVenda.ultimoDiaExibicao}`;
}
