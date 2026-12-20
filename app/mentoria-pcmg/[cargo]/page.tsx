import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cargos, type CargoSlug } from '../_data/cargos';
import { Cronograma } from '../_components/cronograma';
import EventoPagina from '../_components/EventoPagina';
import { site } from '../_data/site';
import { RodapeMarca, WhatsAppFlutuante } from '../_components/ui';
import {
  Apresentacao,
  ArquivosGratuitos,
  ChamadaFinal,
  Diferenciais,
  Duvidas,
  Etapas,
  FaixaAutoridade,
  Faq,
  Garantia,
  Hero,
  Material,
  MenuTopo,
  Metodo,
  ParaQuem,
  Planos,
  Qualificacao,
  RaioX,
  Resumo,
  Rotina,
  Transparencia,
} from '../_components/vendas';
import { Calculadora, Comparativo, EmBreve, Mentor, Plataforma, SimuladoGratis } from '../_components/extras';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(cargos).map((cargo) => ({ cargo }));
}

function obterCargo(slug: string) {
  return slug in cargos ? cargos[slug as CargoSlug] : null;
}

export async function generateMetadata({ params }: { params: Promise<{ cargo: string }> }): Promise<Metadata> {
  const { cargo: slug } = await params;
  const cargo = obterCargo(slug);
  if (!cargo) return {};
  return {
    title: `Mentoria ${cargo.nome} PCMG`,
    description: `Mentoria para ${cargo.nomeOficial} da PCMG: questões inéditas comentadas alternativa por alternativa, organizadas pelo edital, desempenho por disciplina e contato direto com o mentor.`,
    alternates: { canonical: `${site.base}/${cargo.slug}` },
  };
}

export default async function PaginaCargo({ params }: { params: Promise<{ cargo: string }> }) {
  const { cargo: slug } = await params;
  const cargo = obterCargo(slug);
  if (!cargo) notFound();

  return (
    <>
      <EventoPagina
        nome="ViewContent"
        params={{
          content_name: `Mentoria ${cargo.nome} PCMG`,
          content_category: 'mentoria-pcmg',
          content_ids: [cargo.slug],
          content_type: 'product',
        }}
      />
      <MenuTopo cargo={cargo} />
      <ArquivosGratuitos cargo={cargo} />
      <main>
        <Hero cargo={cargo} />
        <FaixaAutoridade />
        <Cronograma />
        <Apresentacao cargo={cargo} />
        <Planos cargo={cargo} />
        <RaioX cargo={cargo} />
        <Transparencia />
        <Diferenciais />
        <Comparativo />
        <ParaQuem />
        <Rotina />
        <Plataforma />
        <SimuladoGratis />
        <Resumo cargo={cargo} />
        <Garantia />
        <Metodo />
        <Material cargo={cargo} />
        <EmBreve />
        <Etapas cargo={cargo} />
        <Calculadora cargo={cargo} />
        <Duvidas cargo={cargo} />
        <Qualificacao />
        <Mentor />
        <Faq cargo={cargo} />
        <ChamadaFinal cargo={cargo} />
      </main>
      <RodapeMarca frase="A mentoria que coloca você na vaga" />
      <WhatsAppFlutuante mensagem={`Olá! Quero saber mais sobre a mentoria para ${cargo.nome} PCMG.`} />
    </>
  );
}
