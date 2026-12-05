import type { Metadata } from 'next';
import { faqHub } from './_data/conteudo';
import { site } from './_data/site';
import { RodapeMarca, WhatsAppFlutuante } from './_components/ui';
import { BarraTopo, FaixaAutoridade, Garantia, ListaFaq } from './_components/vendas';
import { Mentor, Plataforma, SimuladoGratis } from './_components/extras';
import { ApresentacaoHub, CarreirasLadoALado, ChamadaFinalHub, HeroHub } from './_components/hub';

// Página de entrada da mentoria: recebe o tráfego frio (site principal, Instagram, Google).
// Apresenta o que vale para os três cargos e leva cada visitante à página da sua carreira,
// onde ficam os planos e a compra. Não vende direto daqui.

export const metadata: Metadata = {
  title: 'Mentoria PCMG: Investigador, Perito Criminal e Médico-Legista',
  alternates: { canonical: site.base },
};

export default function EntradaPlanoTatico() {
  return (
    <>
      <BarraTopo
        itens={[
          { href: '#carreiras', rotulo: 'Carreiras' },
          { href: '#apresentacao', rotulo: 'Apresentação' },
          { href: '#simulado', rotulo: 'Teste grátis' },
          { href: '#mentor', rotulo: 'Mentor' },
          { href: '#faq', rotulo: 'Dúvidas' },
        ]}
      />
      <main>
        <HeroHub />
        <FaixaAutoridade />
        <ApresentacaoHub />
        <Plataforma />
        <Mentor cta={{ href: '#carreiras', texto: 'Escolher a minha carreira' }} />
        <SimuladoGratis alternada />
        <CarreirasLadoALado />
        <Garantia />
        <ListaFaq itens={faqHub(site.concurso.previsaoEditalExibicao)} alternada={false} />
        <ChamadaFinalHub />
      </main>
      <RodapeMarca frase="Estude com plano" />
      <WhatsAppFlutuante />
    </>
  );
}
