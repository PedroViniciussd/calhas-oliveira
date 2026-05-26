'use client';

import Image from 'next/image';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Hammer,
  Home,
  MapPin,
  Phone,
  Star,
  Wrench,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';

const phone = '61981990940';

const whatsappUrl = `https://wa.me/55${phone}?text=${encodeURIComponent(
  'Olá! Vim pelo site da Calhas Oliveira e gostaria de solicitar um orçamento para calhas, rufos, pingadeiras ou cobertura metálica.'
)}`;

const areasAtendidas = [
  'Taguatinga',
  'Brasília',
  'Vicente Pires',
  'Águas Claras',
  'Samambaia',
  'Ceilândia',
  'Guará',
  'DF e região',
];

const services = [
  {
    icon: Droplets,
    title: 'Instalação de calhas no DF',
    text: 'Instalação de calhas sob medida em Taguatinga, Brasília e região para conduzir a água da chuva, proteger paredes, telhados, fachadas e evitar infiltrações.',
  },
  {
    icon: Wrench,
    title: 'Manutenção de calhas',
    text: 'Manutenção de calhas com correção de vazamentos, limpeza, revisão de caimento, troca de peças e ajustes para melhorar o escoamento da água da chuva.',
  },
  {
    icon: Hammer,
    title: 'Rufos e pingadeiras',
    text: 'Instalação de rufos e pingadeiras em Brasília e DF para proteger muros, fachadas, platibandas e telhados contra umidade, manchas e infiltrações.',
  },
  {
    icon: Home,
    title: 'Coberturas metálicas em zinco',
    text: 'Coberturas em zinco e fechamentos metálicos para áreas externas, laterais de parede, telhados e pontos vulneráveis à chuva em imóveis residenciais e comerciais.',
  },
];

const portfolio = [
  ['pingadeiras', 'Pingadeiras'],
  ['calha-beiral-moldura-escada', 'Calha beiral moldura escada'],
  ['calha-moldura-beiral', 'Calha moldura beiral'],
  ['calha-moldura-cinza', 'Calha moldura beiral com cinza'],
  ['acabamento-pingadeira-preta', 'Acabamento em pingadeira (5 cm) cor preta'],
  ['cobertura-lateral-zinco', 'Cobertura lateral de parede com telhas em zinco'],
  ['cobertura-telha-zinco-infiltracao', 'Cobertura de telha de zinco contra infiltração na parede'],
  ['calha-moldura-areia', 'Calha moldura, cor areia'],
];

const faq = [
  {
    question: 'A Calhas Oliveira atende Taguatinga e Brasília?',
    answer:
      'Sim. A Calhas Oliveira realiza instalação de calhas, manutenção de calhas, rufos, pingadeiras e coberturas metálicas em Taguatinga, Brasília, Vicente Pires, Águas Claras, Samambaia, Ceilândia, Guará e outras regiões do DF.',
  },
  {
    question: 'Quando preciso instalar calhas no meu imóvel?',
    answer:
      'A instalação de calhas é indicada quando a água da chuva escorre diretamente pelas paredes, causa manchas, umidade, infiltrações, desgaste da pintura ou acúmulo de água próximo ao imóvel.',
  },
  {
    question: 'Qual a diferença entre calha, rufo e pingadeira?',
    answer:
      'A calha conduz a água da chuva do telhado. O rufo protege encontros entre telhado, parede e cobertura. A pingadeira evita que a água escorra pela fachada, muro ou acabamento.',
  },
  {
    question: 'Vocês fazem orçamento pelo WhatsApp?',
    answer:
      'Sim. Você pode enviar fotos do local, informar o bairro ou cidade e explicar o tipo de serviço desejado para receber uma orientação inicial pelo WhatsApp.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Calhas Oliveira',
  image: 'https://calhasoliveira.vercel.app/assets/logo-calhas-oliveira.jpg',
  url: 'https://calhasoliveira.vercel.app',
  telephone: '+55 61 98199-0940',
  priceRange: '$$',
  description:
    'Empresa especializada em instalação de calhas, manutenção de calhas, rufos, pingadeiras e coberturas metálicas em Taguatinga, Brasília, Distrito Federal e região.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'DF',
    addressCountry: 'BR',
  },
  areaServed: [
    'Taguatinga',
    'Brasília',
    'Vicente Pires',
    'Águas Claras',
    'Samambaia',
    'Ceilândia',
    'Guará',
    'Distrito Federal',
    'DF e região',
  ],
  sameAs: ['https://www.instagram.com/calhasoliveira061/'],
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Instalação de calhas em Taguatinga e Brasília',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Rufos e pingadeiras no DF',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Coberturas metálicas em zinco',
      },
    },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071426]/90 backdrop-blur-xl">
  <nav
    className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8"
    aria-label="Menu principal"
  >
    <a
      href="#inicio"
      className="focus-ring flex items-center gap-3 rounded-xl"
      aria-label="Calhas Oliveira - início"
    >
      <Image
        src="/assets/logo-calhas-oliveira.jpg"
        alt="Logo Calhas Oliveira - empresa de calhas no Distrito Federal"
        width={96}
        height={68}
        className="h-12 w-auto object-contain"
        priority
      />
      <span className="hidden text-sm font-black uppercase tracking-[.18em] text-white sm:block">
        Calhas Oliveira
      </span>
    </a>

    <div className="hidden items-center gap-8 text-sm font-semibold text-slate-200 md:flex">
      <a className="transition hover:text-[#f2b536]" href="#servicos">
        Serviços
      </a>
      <a className="transition hover:text-[#f2b536]" href="#areas">
        Áreas atendidas
      </a>
      <a className="transition hover:text-[#f2b536]" href="#obras">
        Obras
      </a>
      <a className="transition hover:text-[#f2b536]" href="#contato">
        Contato
      </a>
    </div>

    <div className="hidden md:block">
      <a
        href={whatsappUrl}
        className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#f2b536] px-5 py-3 text-sm font-black text-[#071426] shadow-lg shadow-yellow-500/20 transition hover:-translate-y-0.5 hover:bg-white"
      >
        <Phone size={18} />
        Orçamento
      </a>
    </div>

    <button
      type="button"
      onClick={() => setMenuOpen(!menuOpen)}
      className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white md:hidden"
      aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
    >
      {menuOpen ? <X size={24} /> : <Menu size={24} />}
    </button>
  </nav>

  {menuOpen && (
    <div
      id="mobile-menu"
      className="border-t border-white/10 bg-[#071426] px-4 pb-5 pt-3 md:hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2">
        <a
          onClick={() => setMenuOpen(false)}
          className="rounded-2xl px-4 py-3 text-base font-bold text-white transition hover:bg-white/10 hover:text-[#f2b536]"
          href="#servicos"
        >
          Serviços
        </a>

        <a
          onClick={() => setMenuOpen(false)}
          className="rounded-2xl px-4 py-3 text-base font-bold text-white transition hover:bg-white/10 hover:text-[#f2b536]"
          href="#areas"
        >
          Áreas atendidas
        </a>

        <a
          onClick={() => setMenuOpen(false)}
          className="rounded-2xl px-4 py-3 text-base font-bold text-white transition hover:bg-white/10 hover:text-[#f2b536]"
          href="#obras"
        >
          Obras
        </a>

        <a
          onClick={() => setMenuOpen(false)}
          className="rounded-2xl px-4 py-3 text-base font-bold text-white transition hover:bg-white/10 hover:text-[#f2b536]"
          href="#contato"
        >
          Contato
        </a>

        <a
          onClick={() => setMenuOpen(false)}
          href={whatsappUrl}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#f2b536] px-6 py-4 text-base font-black text-[#071426] transition hover:bg-white"
        >
          <Phone size={19} />
          Solicitar orçamento
        </a>
      </div>
    </div>
  )}
</header>

      <section
        id="inicio"
        className="relative min-h-screen overflow-hidden bg-[#06111f] pt-24 text-white"
      >
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <Image
            src="/assets/portfolio/calha-beiral-moldura-escada.jpg"
            alt="Instalação de calha beiral em imóvel no Distrito Federal"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(242,181,54,.26),transparent_28%),linear-gradient(115deg,#06111f_0%,rgba(6,17,31,.96)_42%,rgba(6,17,31,.74)_100%)]"
          aria-hidden="true"
        />

        <div
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#06111f] to-transparent"
          aria-hidden="true"
        />

        <div
          className="absolute -right-28 top-24 hidden h-[520px] w-[520px] rotate-45 border border-[#f2b536]/30 lg:block"
          aria-hidden="true"
        />

        <div
          className="absolute right-16 top-52 hidden h-64 w-64 rotate-45 border border-white/10 lg:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-4 py-12 lg:grid-cols-[.95fr_1.05fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-md">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#f2b536]" />
              <span className="text-sm font-black uppercase tracking-[.22em] text-[#f2b536]">
                Calhas Oliveira • Taguatinga, Brasília e DF
              </span>
            </div>

            <h1 className="text-balance text-5xl font-black leading-[.94] tracking-[-.05em] sm:text-6xl lg:text-5xl">
              Instalação de calhas, rufos e pingadeiras em Taguatinga, Brasília
              e região.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              A Calhas Oliveira é especializada em calhas sob medida, rufos,
              pingadeiras e coberturas metálicas em zinco para proteger imóveis
              contra infiltrações, umidade, manchas nas paredes e danos causados
              pela água da chuva no Distrito Federal.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-[#f2b536] px-8 py-4 text-base font-black text-[#06111f] shadow-2xl shadow-yellow-500/20 transition hover:-translate-y-0.5 hover:bg-white"
              >
                Solicitar orçamento no WhatsApp
                <ArrowRight size={20} />
              </a>

              <a
                href="#obras"
                className="focus-ring inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white hover:text-[#06111f]"
              >
                Ver serviços realizados
              </a>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-3 overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/8 backdrop-blur-md">
              {[
                ['Calhas', 'sob medida'],
                ['Rufos', 'e pingadeiras'],
                ['Zinco', 'coberturas'],
              ].map(([a, b]) => (
                <div
                  key={a}
                  className="border-r border-white/10 p-4 last:border-r-0 sm:p-5"
                >
                  <strong className="block text-lg font-black text-white sm:text-2xl">
                    {a}
                  </strong>
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-300 sm:text-sm">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden min-h-[620px] lg:block">
            <div className="absolute left-8 top-0 z-10 w-[330px] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <Image
                src="/assets/logo-calhas-oliveira.jpg"
                alt="Logo oficial da Calhas Oliveira"
                width={869}
                height={614}
                className="rounded-[1.4rem] object-contain"
                priority
              />
            </div>

            <div className="absolute right-0 top-24 w-[410px] overflow-hidden rounded-[2.4rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem]">
                <Image
                  src="/assets/portfolio/calha-moldura-beiral.jpg"
                  alt="Calha moldura beiral instalada em residência no DF"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="absolute bottom-16 left-0 w-[360px] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/assets/portfolio/cobertura-telha-zinco-infiltracao.jpg"
                  alt="Cobertura de zinco para evitar infiltração em parede"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute bottom-0 right-12 z-20 rounded-[1.8rem] border border-[#f2b536]/35 bg-[#f2b536] p-6 text-[#06111f] shadow-2xl">
              <p className="text-sm font-black uppercase tracking-[.18em]">
                Atendimento rápido
              </p>
              <p className="mt-1 text-2xl font-black">(61) 98199-0940</p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-white px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-black uppercase tracking-[.22em] text-[#d89216]">
              Serviços especializados no DF
            </span>

            <h2 className="mt-3 text-balance text-3xl font-black text-slate-950 md:text-5xl">
              Calhas, rufos, pingadeiras e coberturas metálicas para proteger seu
              imóvel.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Trabalhamos com soluções para telhados, fachadas, muros,
              platibandas e áreas externas, com foco em escoamento correto da
              água da chuva, acabamento profissional e prevenção contra
              infiltrações em imóveis residenciais e comerciais.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071426] text-[#f2b536]">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-black text-slate-950">{title}</h3>

                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071426] px-4 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <span className="text-sm font-black uppercase tracking-[.22em] text-[#f2b536]">
              Prevenção contra infiltrações
            </span>

            <h2 className="mt-3 text-3xl font-black md:text-5xl">
              A chuva não avisa. A calha certa evita infiltração, umidade e
              reforma cara.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-200">
              Uma calha mal dimensionada, um rufo mal instalado ou a falta de
              pingadeira pode causar problemas sérios no imóvel. Por isso, a
              Calhas Oliveira trabalha com instalação técnica e acabamento
              pensado para aumentar a durabilidade da estrutura.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Evita manchas e umidade nas paredes',
              'Ajuda a proteger pintura, forro e acabamento',
              'Direciona corretamente a água do telhado',
              'Valoriza o imóvel com acabamento limpo',
            ].map((item) => (
              <p
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-white/8 p-5 text-lg font-bold"
              >
                <CheckCircle2 className="mt-1 shrink-0 text-[#f2b536]" />
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="bg-white px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <span className="text-sm font-black uppercase tracking-[.22em] text-[#d89216]">
                Atendimento local
              </span>

              <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">
                Calhas em Taguatinga, Brasília e principais regiões do Distrito
                Federal.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                A Calhas Oliveira atende clientes que buscam instalação de
                calhas em Taguatinga, manutenção de calhas em Brasília, rufos,
                pingadeiras e coberturas metálicas no DF. O objetivo é oferecer
                um serviço seguro, bem acabado e adequado para cada tipo de
                telhado, muro, fachada ou área externa.
              </p>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                Se você está procurando uma empresa de calhas no Distrito
                Federal, fale com a equipe e solicite uma avaliação pelo
                WhatsApp.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {areasAtendidas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 font-black text-slate-900"
                >
                  <MapPin className="text-[#d89216]" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="obras" className="bg-slate-50 px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="text-sm font-black uppercase tracking-[.22em] text-[#d89216]">
                Serviços realizados
              </span>

              <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">
                Trabalhos de calhas, pingadeiras e coberturas realizados pela
                Calhas Oliveira.
              </h2>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                Conheça alguns serviços executados em calhas, rufos, pingadeiras
                e coberturas em zinco, com foco em proteção contra água da
                chuva, acabamento técnico e prevenção de infiltrações.
              </p>
            </div>

            <a
              href={whatsappUrl}
              className="focus-ring inline-flex w-fit items-center gap-2 rounded-full bg-[#071426] px-6 py-4 font-black text-white transition hover:bg-[#f2b536] hover:text-[#071426]"
            >
              Pedir orçamento
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.map(([slug, title]) => (
              <article
                key={slug}
                className="group overflow-hidden rounded-[1.75rem] bg-white card-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`/assets/portfolio/${slug}.jpg`}
                    alt={`${title} - serviço de calha, rufo, pingadeira ou cobertura realizado pela Calhas Oliveira no DF`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 25vw"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-black text-slate-950">{title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Serviço realizado com acabamento técnico para proteger o
                    imóvel contra água da chuva, infiltrações, umidade e desgaste
                    nas áreas externas.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-black uppercase tracking-[.22em] text-[#d89216]">
              Perguntas frequentes
            </span>

            <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">
              Dúvidas sobre calhas, rufos, pingadeiras e coberturas no DF.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Veja respostas rápidas para quem procura instalação de calhas,
              manutenção de calhas, pingadeiras, rufos e coberturas metálicas em
              Taguatinga, Brasília e região.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4">
            {faq.map((item) => (
              <article
                key={item.question}
                className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-xl font-black text-slate-950">
                  {item.question}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="bg-white px-4 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#071426] text-white card-shadow lg:grid-cols-2">
          <div className="p-8 md:p-12 lg:p-16">
            <span className="text-sm font-black uppercase tracking-[.22em] text-[#f2b536]">
              Orçamento pelo WhatsApp
            </span>

            <h2 className="mt-3 text-3xl font-black md:text-5xl">
              Solicite uma avaliação para calhas, rufos, pingadeiras ou cobertura
              metálica.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-200">
              Envie uma mensagem para a Calhas Oliveira informando o tipo de
              serviço, bairro ou cidade no DF e, se possível, fotos do local.
              Assim fica mais fácil entender a necessidade do imóvel e orientar
              sobre a melhor solução.
            </p>

            <div className="mt-8 space-y-4 text-lg font-bold">
              <p className="flex items-center gap-3">
                <Phone className="text-[#f2b536]" />
                (61) 98199-0940
              </p>

              <p className="flex items-center gap-3">
                <MapPin className="text-[#f2b536]" />
                Taguatinga, Brasília e DF
              </p>

              <p className="flex items-center gap-3">
                <ShieldCheck className="text-[#f2b536]" />
                Instalação, manutenção e acabamento profissional
              </p>

              <p className="flex items-center gap-3">
                <Star className="text-[#f2b536]" />
                Qualidade, confiança e atendimento direto
              </p>
            </div>

            <a
              href={whatsappUrl}
              className="focus-ring mt-9 inline-flex items-center gap-2 rounded-full bg-[#f2b536] px-8 py-4 text-lg font-black text-[#071426] transition hover:bg-white"
            >
              Chamar no WhatsApp
              <ArrowRight size={20} />
            </a>
          </div>

          <div className="relative min-h-[420px]">
            <Image
              src="/assets/portfolio/calha-beiral-moldura-escada.jpg"
              alt="Instalação de calha beiral realizada pela Calhas Oliveira no DF"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

  <footer className="bg-[#050b14] px-4 pt-16 text-slate-300 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-10 pb-10 md:grid-cols-[1.2fr_.8fr_1fr] md:items-start">
      <div>
        <Image
          src="/assets/logo-calhas-oliveira.jpg"
          alt="Logo Calhas Oliveira"
          width={140}
          height={95}
          className="mb-5 h-20 w-auto object-contain"
        />

        <p className="max-w-sm text-base leading-7 text-slate-400">
          Calhas Oliveira é especializada em instalação de calhas, rufos,
          pingadeiras, manutenção de calhas e coberturas metálicas em
          Taguatinga, Brasília, Distrito Federal e região.
        </p>
      </div>

      <div>
        <h3 className="mb-5 text-sm font-black uppercase tracking-[.22em] text-[#f2b536]">
          Menu
        </h3>

        <nav className="flex flex-col gap-3 text-base font-semibold">
          <a className="transition hover:text-[#f2b536]" href="#inicio">
            Início
          </a>
          <a className="transition hover:text-[#f2b536]" href="#servicos">
            Serviços
          </a>
          <a className="transition hover:text-[#f2b536]" href="#areas">
            Áreas atendidas
          </a>
          <a className="transition hover:text-[#f2b536]" href="#obras">
            Obras realizadas
          </a>
          <a className="transition hover:text-[#f2b536]" href="#contato">
            Contato
          </a>
        </nav>
      </div>

      <div>
        <h3 className="mb-5 text-sm font-black uppercase tracking-[.22em] text-[#f2b536]">
          Atendimento
        </h3>

        <div className="space-y-4 text-base">
          <p className="flex items-start gap-3">
            <Phone className="mt-1 shrink-0 text-[#f2b536]" size={20} />
            <span>
              <strong className="block text-white">(61) 98199-0940</strong>
              Orçamentos pelo WhatsApp
            </span>
          </p>

          <p className="flex items-start gap-3">
            <MapPin className="mt-1 shrink-0 text-[#f2b536]" size={20} />
            <span>
              <strong className="block text-white">
                Taguatinga, Brasília e DF
              </strong>
              Atendimento em toda a região
            </span>
          </p>

          <a
            href={whatsappUrl}
            className="inline-flex items-center gap-2 rounded-full bg-[#f2b536] px-6 py-3 text-sm font-black text-[#071426] transition hover:bg-white"
          >
            Chamar no WhatsApp
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} Calhas Oliveira. Todos os direitos
        reservados.
      </p>

      <p>
        Desenvolvido por:{' '}
        <a
          href="https://kinkajoudev.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#f2b536] transition hover:text-white"
        >
          Kinkajou Dev
        </a>
      </p>
    </div>
  </div>
</footer>
    </main>
  );
}