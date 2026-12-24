import type { Metadata } from 'next';
import Link from 'next/link';
import { cortesia, preVenda } from '../_data/preVenda';
import { site } from '../_data/site';
import { Campo, LinkLei, PaginaLegal } from '../_components/legal';

export const metadata: Metadata = {
  title: 'Termos de uso',
  alternates: { canonical: `${site.base}/termos` },
};

export default function Termos() {
  const { responsavel, email } = site.legal;
  return (
    <PaginaLegal titulo="Termos de uso">
      <p>
        Estes termos valem para as páginas de apresentação e para a área do aluno do Plano Tático. Ao comprar um produto
        ou usar a área do aluno, você concorda com eles.
      </p>

      <h2>Quem oferece</h2>
      <p>
        O Plano Tático é oferecido por <Campo valor={responsavel} rotulo="nome completo" />, pessoa física. Contato:{' '}
        <Campo valor={email} rotulo="e-mail de contato" />.
      </p>

      <h2>Sua conta é individual</h2>
      <ul>
        <li>A conta é sua e de mais ninguém. Não compartilhe o seu e-mail e a sua senha.</li>
        <li>O conteúdo é para o seu estudo pessoal. Não copie, não distribua e não revenda as questões, os comentários ou as aulas.</li>
      </ul>

      <h2>Prazo do acesso</h2>
      <p>O acesso dura o prazo do produto comprado, informado na página do produto. Comprar um produto não libera outro.</p>
      <p>
        <strong>
          Compras na pré-venda (de {preVenda.abreCompleto} a {preVenda.ultimoDiaCompleto}):
        </strong>{' '}
        o acesso é liberado quando a compra é aprovada e, até {preVenda.inicioCompleto}/2027, as videoaulas e os materiais são
        publicados aos poucos. No plano de 3 meses, o prazo começa a contar em {preVenda.inicioCompleto}/2027 e vale até{' '}
        {preVenda.acessoAte['3m']}. No plano de 6 meses, com a cortesia de lançamento, o acesso vai até {cortesia.acessoAte}.
      </p>

      <h2>Pagamento, garantia e reembolso</h2>
      <ul>
        <li>
          O pagamento, a garantia e o reembolso são feitos pela <strong>Hotmart</strong>, conforme as regras dela.
        </li>
        <li>
          Pelo{' '}
          <LinkLei href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm">art. 49 do Código de Defesa do Consumidor</LinkLei>,
          você pode desistir da compra em até 7 dias, com a devolução dos valores pagos.
        </li>
        <li>Com o reembolso ou o cancelamento da compra, o acesso ao produto é encerrado.</li>
      </ul>

      <h2>O que o conteúdo é, e o que não é</h2>
      <ul>
        <li>
          O conteúdo é material de preparação. <strong>Não garante aprovação</strong> em concurso.
        </li>
        <li>
          Enquanto não houver edital publicado, a estrutura da prova e os conteúdos apresentados são{' '}
          <strong>uma estimativa</strong> baseada em editais anteriores. O edital oficial pode ser diferente.
        </li>
        <li>
          O Plano Tático é uma plataforma <strong>independente</strong>, sem vínculo com os órgãos públicos ou com as bancas
          dos concursos.
        </li>
        <li>
          As funcionalidades apresentadas como “em desenvolvimento” não fazem parte do que é entregue na compra.
        </li>
      </ul>

      <h2>Suspensão do acesso</h2>
      <p>
        Podemos suspender ou encerrar o acesso em caso de compartilhamento da conta ou de abuso, como o uso de programas
        para copiar o conteúdo em massa ou tentativas de invadir a plataforma.
      </p>

      <h2>Privacidade</h2>
      <p>
        O uso dos seus dados está explicado na{' '}
        <Link href={site.links.privacidade} className="text-pt-gold-light underline underline-offset-4">
          Política de privacidade
        </Link>
        .
      </p>

      <h2>Mudanças nestes termos</h2>
      <p>Quando estes termos mudarem, a data no topo será atualizada. Mudanças importantes também serão avisadas por e-mail.</p>

      <h2>Contato</h2>
      <p>
        Dúvidas sobre estes termos: <Campo valor={email} rotulo="e-mail de contato" />.
      </p>
    </PaginaLegal>
  );
}
