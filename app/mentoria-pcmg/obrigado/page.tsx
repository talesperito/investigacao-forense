import type { Metadata } from 'next';
import { ArrowUpRight, KeyRound, LogIn, Mail, MessageCircle } from 'lucide-react';
import { site, whatsappUrl } from '../_data/site';
import { Brasao, RodapeMarca } from '../_components/ui';

// Página de obrigado da Hotmart: configurar nos 6 produtos como URL de redirecionamento após a compra
// (https://www.investigacaoforense.com/mentoria-pcmg/obrigado).
// O e-mail de acesso é disparado pela plataforma quando o aviso da Hotmart chega, o que pode levar
// alguns minutos, por isso a página orienta a conferir o e-mail em vez de mandar direto para o login.

export const metadata: Metadata = {
  title: 'Compra recebida',
  alternates: { canonical: `${site.base}/obrigado` },
  robots: { index: false, follow: false },
};

const passos = [
  {
    Icone: Mail,
    titulo: 'Abra o e-mail da compra',
    texto: 'Enviamos o link de acesso para o mesmo e-mail que você usou na Hotmart. Confira também spam e promoções.',
  },
  {
    Icone: KeyRound,
    titulo: 'Crie a sua senha',
    texto: 'Clique no link e defina a sua senha. Por segurança, o link vale por 1 hora.',
  },
  {
    Icone: LogIn,
    titulo: 'Entre na plataforma',
    texto: 'Pronto. Daí em diante, é só entrar com o seu e-mail e a senha que você criou.',
  },
];

export default function Obrigado() {
  return (
    <>
      <main className="relative overflow-hidden">
        <div className="pt-glow pointer-events-none absolute inset-x-0 top-0 h-[700px]" aria-hidden />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center px-5 pb-16 pt-14 text-center">
          <Brasao size={120} priority />
          <p className="pt-pill mt-7 uppercase">Compra recebida</p>
          <h1 className="mt-5 font-display uppercase leading-[0.92]">
            <span className="block text-5xl text-white sm:text-6xl">Bem-vindo ao</span>
            <span className="pt-gold block text-6xl sm:text-7xl">Plano Tático</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pt-silver">
            Assim que o pagamento for aprovado, o seu acesso é liberado e você recebe um e-mail para entrar na plataforma.
            No cartão isso leva alguns minutos. No boleto ou Pix, acontece depois da compensação.
          </p>

          <ol className="mt-10 w-full space-y-3 text-left">
            {passos.map(({ Icone, titulo, texto }, i) => (
              <li key={titulo} className="pt-card flex items-start gap-5 rounded-2xl p-6">
                <span className="pt-gold w-10 shrink-0 font-display text-5xl leading-[0.85]">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="inline-flex items-center gap-2 font-display text-3xl uppercase tracking-[0.02em] text-white">
                    <Icone className="h-6 w-6 text-pt-gold" aria-hidden />
                    {titulo}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-pt-muted">{texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 w-full rounded-2xl border border-white/[0.08] bg-[#121212] p-6">
            <p className="text-lg font-semibold text-white">O e-mail não chegou em alguns minutos?</p>
            <p className="mt-1 text-base text-pt-muted">
              Peça um novo link no Primeiro acesso, informando o e-mail da compra.
            </p>
            {site.links.primeiroAcesso ? (
              <a href={site.links.primeiroAcesso} className="pt-btn mt-5 w-full text-lg">
                Fazer o primeiro acesso <ArrowUpRight className="h-5 w-5" aria-hidden />
              </a>
            ) : (
              <p className="mt-5 rounded-full border border-dashed border-white/15 py-3 text-base text-pt-muted">
                Link do primeiro acesso em breve
              </p>
            )}
            <a
              href={whatsappUrl('Olá! Comprei a mentoria Plano Tático e não recebi o e-mail de acesso.')}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-btn-ghost mt-3 w-full text-base"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Falar com a equipe no WhatsApp
            </a>
          </div>
        </div>
      </main>
      <RodapeMarca frase="O treino começa agora" />
    </>
  );
}
