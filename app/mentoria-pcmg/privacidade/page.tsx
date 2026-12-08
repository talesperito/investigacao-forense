import type { Metadata } from 'next';
import { site } from '../_data/site';
import { Campo, LinkLei, PaginaLegal } from '../_components/legal';

export const metadata: Metadata = {
  title: 'Política de privacidade',
  alternates: { canonical: `${site.base}/privacidade` },
};

const LGPD = 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm';

const dados = [
  {
    dado: 'Seu e-mail',
    para: 'Criar e manter a sua conta, entrar, enviar os links de acesso e os avisos sobre a compra',
    base: 'Execução de contrato',
    tempo: 'Enquanto a conta existir',
  },
  {
    dado: 'Sua senha',
    para: 'Entrar na conta. Guardamos só uma versão cifrada (hash), nunca a senha',
    base: 'Execução de contrato',
    tempo: 'Enquanto a conta existir',
  },
  {
    dado: 'Sessão (o cookie que mantém você conectado)',
    para: 'Manter você conectado. No servidor fica só uma versão cifrada da chave',
    base: 'Execução de contrato',
    tempo: 'Vale por até 30 dias, renovada com o uso (12 horas para o administrador). É apagada 7 dias depois de vencer',
  },
  {
    dado: 'Links enviados por e-mail (primeiro acesso e nova senha)',
    para: 'Confirmar que o e-mail é seu. Cada link vale 1 hora e funciona uma única vez',
    base: 'Execução de contrato',
    tempo: 'Apagados 7 dias depois de vencer',
  },
  {
    dado: 'Registro de tentativas de entrada e de pedidos de link',
    para: 'Evitar abuso e tentativas de invasão. Guardamos só um código gerado a partir do e-mail e do endereço IP, com uma chave secreta; nunca o e-mail ou o IP em si',
    base: 'Legítimo interesse',
    tempo: '30 dias',
  },
  {
    dado: 'Suas respostas às questões, o tempo de cada resposta, a área escolhida, as aulas que você marcou como assistidas e o seu desempenho',
    para: 'Oferecer o estudo e mostrar o seu progresso',
    base: 'Execução de contrato',
    tempo: 'Enquanto a conta existir, mesmo depois de um reembolso',
  },
  {
    dado: 'Dados da compra enviados pela Hotmart: código da compra, produto, e-mail, situação da compra e datas',
    para: 'Liberar e encerrar o seu acesso conforme a compra e conferir problemas',
    base: 'Execução de contrato e, depois do fim da conta, obrigação legal',
    tempo: 'Enquanto a conta existir; depois, só pelo tempo exigido por lei (art. 16, I, da LGPD)',
  },
  {
    dado: 'Nome de exibição dos professores das aulas',
    para: 'Mostrar quem dá cada aula, com a autorização do professor',
    base: 'Execução de contrato',
    tempo: 'Enquanto as aulas estiverem disponíveis',
  },
];

export default function Privacidade() {
  const { responsavel, email, hospedagemPlataforma } = site.legal;
  return (
    <PaginaLegal titulo="Política de privacidade">
      <p>
        Esta política explica, em linguagem simples, quais dados pessoais o Plano Tático usa, para quê, por quanto tempo e
        como você pode pedir acesso, correção ou exclusão. Ela vale para as páginas de apresentação da mentoria e para a
        área do aluno, e segue a <LinkLei href={LGPD}>Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018)</LinkLei>.
      </p>

      <h2>Quem é o responsável</h2>
      <p>
        O Plano Tático é oferecido por <Campo valor={responsavel} rotulo="nome completo" />, pessoa física, que decide como
        os dados são tratados (o “controlador”, na LGPD).
      </p>
      <p>
        Para qualquer assunto sobre os seus dados, escreva para <Campo valor={email} rotulo="e-mail de contato" />.
      </p>

      <h2>Quais dados usamos, para quê e por quanto tempo</h2>
      <p>
        A base legal indicada é a do <LinkLei href={LGPD}>art. 7º da LGPD</LinkLei>: <strong>execução de contrato</strong> (o
        curso que você comprou), <strong>obrigação legal</strong> ou <strong>legítimo interesse</strong>.
      </p>
      <div className="mt-6 space-y-3">
        {dados.map((d) => (
          <dl key={d.dado} className="rounded-xl border border-white/[0.08] bg-[#121212] p-5 text-base">
            <dt className="font-semibold text-white">{d.dado}</dt>
            <dd className="mt-2">
              <span className="text-pt-muted">Para quê: </span>
              {d.para}
            </dd>
            <dd className="mt-1">
              <span className="text-pt-muted">Base legal: </span>
              {d.base}
            </dd>
            <dd className="mt-1">
              <span className="text-pt-muted">Por quanto tempo: </span>
              {d.tempo}
            </dd>
          </dl>
        ))}
      </div>
      <p>
        <strong>Não coletamos</strong> CPF, telefone nem endereço. O nome que a Hotmart envia junto com a compra não é
        guardado.
      </p>

      <h2>Pagamento</h2>
      <p>
        O pagamento, a garantia e o reembolso são feitos pela <strong>Hotmart</strong>. Os dados de pagamento, como o número
        do cartão, ficam com a Hotmart e não chegam até nós. A Hotmart nos avisa da compra com o seu e-mail e o código da
        compra, para liberarmos o acesso. As videoaulas também ficam na Hotmart, que tem conta e senha próprias.
      </p>

      <h2>Cookies e dados no navegador</h2>
      <ul>
        <li>
          Na área do aluno, usamos <strong>um único cookie</strong>, o da sessão, necessário para você entrar. Ele não serve
          para propaganda.
        </li>
        <li>A preferência de tema (claro ou escuro) fica guardada só no seu navegador.</li>
        <li>As páginas de apresentação da mentoria não usam cookies nem ferramentas de rastreamento ou de propaganda.</li>
      </ul>

      <h2>Quem mais trata os seus dados</h2>
      <p>Usamos alguns serviços para a mentoria funcionar. Cada um recebe só o necessário:</p>
      <ul>
        <li>
          <strong>Hotmart:</strong> pagamento, garantia, reembolso e videoaulas.
        </li>
        <li>
          <strong>Brevo:</strong> envio dos e-mails automáticos (links de acesso e avisos). Recebe o seu e-mail e o texto da
          mensagem.
        </li>
        <li>
          <strong>Hospedagem da área do aluno:</strong> <Campo valor={hospedagemPlataforma} rotulo="empresa de hospedagem e país do servidor" />.
          Guarda o banco de dados.
        </li>
        <li>
          <strong>Vercel:</strong> hospedagem das páginas de apresentação da mentoria.
        </li>
        <li>
          <strong>Cloudflare:</strong> endereços do site.
        </li>
        <li>
          <strong>Google (Gmail):</strong> recebe os e-mails que você enviar para o contato.
        </li>
        <li>
          <strong>WhatsApp:</strong> se você nos chamar por lá, a conversa segue as regras do próprio WhatsApp.
        </li>
      </ul>
      <p>
        Alguns desses serviços podem guardar dados em servidores fora do Brasil, conforme as políticas de privacidade deles.
        Não vendemos nem compartilhamos os seus dados para propaganda.
      </p>

      <h2>Registros técnicos do servidor</h2>
      <p>
        Como em qualquer site, os serviços de hospedagem registram cada acesso, com o endereço IP completo, a data e a página
        acessada. Esses registros são dos serviços de hospedagem e ficam fora do nosso controle direto. Nos nossos próprios
        registros, o e-mail aparece mascarado e o IP não aparece.
      </p>

      <h2>Cópias de segurança</h2>
      <p>O responsável faz cópias de segurança do banco de dados periodicamente, guarda em local seguro e apaga as antigas.</p>

      <h2>Seus direitos</h2>
      <p>
        O <LinkLei href={LGPD}>art. 18 da LGPD</LinkLei> garante a você, entre outros, o direito de:
      </p>
      <ul>
        <li>confirmar se tratamos os seus dados e ter acesso a eles;</li>
        <li>corrigir dados incompletos, errados ou desatualizados;</li>
        <li>pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desacordo com a lei;</li>
        <li>pedir a portabilidade dos dados;</li>
        <li>pedir a eliminação dos seus dados, com as exceções previstas na lei;</li>
        <li>saber com quem compartilhamos os seus dados.</li>
      </ul>

      <h2>Como fazer um pedido</h2>
      <p>
        Escreva para <Campo valor={email} rotulo="e-mail de contato" />, de preferência a partir do e-mail da sua conta,
        dizendo o que você quer. Respondemos em até 15 dias.
      </p>
      <p>
        Se você pedir a exclusão da conta, apagamos o seu e-mail, a senha, as sessões, as suas respostas e as aulas marcadas como
        assistidas. Os dados da compra
        ficam guardados só pelo tempo exigido por lei, como explicado acima.
      </p>

      <h2>Segurança</h2>
      <p>
        O acesso é sempre por conexão segura (HTTPS). A senha é guardada cifrada, os links de acesso valem por pouco tempo e
        o painel de administração é usado só pelo responsável.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>Quando esta política mudar, a data no topo será atualizada. Mudanças importantes também serão avisadas por e-mail.</p>
    </PaginaLegal>
  );
}
