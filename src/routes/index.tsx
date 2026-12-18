import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Disc3,
  Guitar,
  MapPin,
  Menu,
  Skull,
  X,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fúria de Aço — Heavy metal no volume máximo" },
      {
        name: "description",
        content:
          "Conheça a Fúria de Aço: quatro integrantes, riffs cortantes e a energia do heavy metal dos anos 80. História, álbum Aço Noturno e turnê.",
      },
      { property: "og:title", content: "Fúria de Aço — Heavy metal no volume máximo" },
      {
        property: "og:description",
        content:
          "Couro, cromo e alto voltagem. Entre no universo da Fúria de Aço e conheça a lenda do metal oitentista.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "A banda", href: "#banda" },
  { label: "Integrantes", href: "#integrantes" },
  { label: "Álbum", href: "#album" },
  { label: "Turnê", href: "#turne" },
];

const members = [
  {
    number: "01",
    name: "Ricardo “Rix” Volt",
    role: "Voz & presença de palco",
    description:
      "Um rugido grave, alcance de sirene e a certeza de que nenhum show termina em silêncio.",
  },
  {
    number: "02",
    name: "Lena Steel",
    role: "Guitarra solo",
    description:
      "Riffs afiados como lâminas e solos velozes que transformaram sua Flying V em assinatura.",
  },
  {
    number: "03",
    name: "Dante Crow",
    role: "Baixo & backing vocals",
    description:
      "Linhas pesadas, precisas e hipnóticas — o trovão que sustenta cada música da banda.",
  },
  {
    number: "04",
    name: "Marco “Máquina” Rocha",
    role: "Bateria",
    description:
      "Bumbo duplo, viradas incendiárias e uma força bruta que parece nunca ficar sem combustível.",
  },
];

const tracks = [
  { title: "Aço Noturno", duration: "4:37" },
  { title: "Correntes de Neon", duration: "3:52" },
  { title: "Cidade em Chamas", duration: "5:11" },
  { title: "Garras de Aço", duration: "4:08" },
  { title: "Olhos do Trovão", duration: "6:02" },
  { title: "Velocidade Animal", duration: "3:44" },
  { title: "Além da Meia-Noite", duration: "4:56" },
  { title: "Nunca Abaixe a Cabeça", duration: "7:13" },
];

const tourDates = [
  {
    day: "16",
    month: "JAN",
    city: "São Paulo, SP",
    venue: "Galpão 84",
    status: "Abertura da turnê",
  },
  {
    day: "24",
    month: "JAN",
    city: "Belo Horizonte, MG",
    venue: "Arena Metrô",
    status: "Ingressos em breve",
  },
  {
    day: "07",
    month: "FEV",
    city: "Curitiba, PR",
    venue: "Templo do Rock",
    status: "Ingressos em breve",
  },
  {
    day: "21",
    month: "FEV",
    city: "Rio de Janeiro, RJ",
    venue: "Doca 13",
    status: "Ingressos em breve",
  },
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="brand-icon" aria-hidden="true">
        <Skull strokeWidth={1.8} />
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={`${compact ? "text-xl" : "text-2xl"} block font-metal tracking-wide text-foreground`}
        >
          Fúria de Aço
        </span>
        {!compact && (
          <span className="mt-1 block font-mono text-[9px] tracking-[0.32em] text-acid uppercase">
            Heavy metal • 1984
          </span>
        )}
      </span>
    </span>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          aria-label="Fúria de Aço — voltar ao início"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#banda" className="metal-button site-cta">
          Conheça a lenda
          <ArrowUpRight aria-hidden="true" />
        </a>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center border border-foreground/25 text-foreground lg:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação para celular"
          className="border-t border-foreground/10 bg-background px-5 py-6 lg:hidden"
        >
          <div className="flex flex-col">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between border-b border-foreground/10 py-4 font-display text-3xl font-bold uppercase italic"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <span className="font-mono text-xs not-italic text-acid">0{index + 1}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="mb-6 flex items-center gap-3 font-mono text-xs font-bold tracking-[0.24em] text-acid uppercase">
      <span>{number}</span>
      <span className="h-px w-10 bg-acid" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteHeader />

      <main>
        <section id="inicio" className="hero-section" aria-labelledby="hero-title">
          <img
            src="/images/furia-hero.webp"
            alt="Caveira cromada entre duas guitarras Flying V cruzadas, cercada por raios magenta e azuis"
            className="absolute inset-0 h-full w-full object-cover object-[66%_center] sm:object-center"
            width="1792"
            height="1008"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="scanlines" aria-hidden="true" />

          <div className="relative z-10 mx-auto flex min-h-[940px] max-w-[1600px] flex-col justify-center px-5 pb-36 pt-36 sm:px-8 md:min-h-screen lg:px-12">
            <div className="max-w-3xl hero-enter">
              <div className="mb-7 flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.25em] text-acid uppercase sm:text-xs">
                <Zap className="size-4 fill-acid" aria-hidden="true" />
                São Paulo • Desde 1984
              </div>

              <h1 id="hero-title" className="hero-title" aria-label="Fúria de Aço">
                <span className="chrome-text block">Fúria</span>
                <span className="chrome-text hero-title-second block">de Aço</span>
              </h1>

              <p className="mt-7 max-w-xl border-l-2 border-neon pl-5 font-display text-2xl font-medium leading-tight text-foreground sm:text-3xl">
                Quatro vidas. Riffs sem piedade.
                <span className="block font-bold text-acid italic">Um único volume: máximo.</span>
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#banda" className="metal-button metal-button-large">
                  Conheça a banda
                  <ArrowDown aria-hidden="true" />
                </a>
                <a href="#album" className="ghost-button">
                  <Disc3 aria-hidden="true" />
                  Explore o álbum
                </a>
              </div>
            </div>

            <div className="absolute inset-x-5 bottom-10 grid grid-cols-3 gap-3 border-t border-foreground/20 pt-5 sm:inset-x-8 sm:gap-8 lg:inset-x-12">
              <div>
                <strong className="block font-display text-2xl font-black text-foreground sm:text-4xl">
                  04
                </strong>
                <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase sm:text-xs">
                  Integrantes
                </span>
              </div>
              <div>
                <strong className="block font-display text-2xl font-black text-foreground sm:text-4xl">
                  127
                </strong>
                <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase sm:text-xs">
                  Shows na estrada
                </span>
              </div>
              <div>
                <strong className="block font-display text-2xl font-black text-foreground sm:text-4xl">
                  1984
                </strong>
                <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase sm:text-xs">
                  O primeiro riff
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-band" aria-label="Barulho, suor, neon, atitude">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="flex shrink-0 items-center" key={group}>
                {["Barulho", "Suor", "Neon", "Atitude", "Alto voltagem", "Couro & cromo"].map(
                  (word) => (
                    <span className="flex items-center" key={`${group}-${word}`}>
                      <span className="px-6 font-display text-xl font-black tracking-wider uppercase italic sm:px-9 sm:text-2xl">
                        {word}
                      </span>
                      <Skull className="size-5" aria-hidden="true" />
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        <section id="banda" className="section-shell" aria-labelledby="band-title">
          <div className="mx-auto max-w-[1500px]">
            <SectionLabel number="01">A banda</SectionLabel>
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="relative lg:col-span-7">
                <div className="photo-frame">
                  <img
                    src="/images/banda-palco.webp"
                    alt="Os quatro integrantes da Fúria de Aço tocando em um palco iluminado por luzes magenta e azuis"
                    className="aspect-[3/2] w-full object-cover"
                    width="1536"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="photo-caption">
                    <span>Arquivo FA_004 / Show 127</span>
                    <span>São Paulo • 1986</span>
                  </div>
                </div>
                <div className="photo-stamp" aria-hidden="true">
                  <span>Ao vivo</span>
                  <strong>100%</strong>
                  <span>Sem trégua</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h2 id="band-title" className="section-title">
                  Não nascemos para ser
                  <span className="block text-neon">esquecidos.</span>
                </h2>
                <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                  A Fúria de Aço nasceu em uma garagem na zona leste de São Paulo, no verão de 1984.
                  Eram quatro amigos, dois amplificadores emprestados e uma vontade impossível de
                  conter: fazer o chão tremer.
                </p>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  Entre fitas cassete, cartazes desenhados à mão e shows em clubes lotados, o grupo
                  criou um som que mistura velocidade, melodia e pura teatralidade. Couro, cromo e
                  neon não são enfeite. São o uniforme.
                </p>
                <blockquote className="mt-9 border-y border-acid/40 py-6 font-display text-2xl font-bold leading-tight uppercase italic text-foreground">
                  “Se o riff não assusta o vizinho, ele ainda não está pronto.”
                  <footer className="mt-3 font-mono text-[10px] font-normal not-italic tracking-widest text-acid uppercase">
                    — Lena Steel, guitarra solo
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section
          id="integrantes"
          className="section-shell border-y border-foreground/10 bg-secondary"
          aria-labelledby="members-title"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <SectionLabel number="02">Formação clássica</SectionLabel>
                <h2 id="members-title" className="section-title">
                  Os quatro cavaleiros
                  <span className="block text-acid">do aço.</span>
                </h2>
              </div>
              <p className="max-w-lg text-lg leading-relaxed text-muted-foreground lg:ml-auto">
                Personalidades diferentes. A mesma obsessão por válvulas quentes, tambores
                ensurdecedores e refrões feitos para milhares de vozes.
              </p>
            </div>

            <div className="mt-14 border-t border-foreground/20">
              {members.map((member) => (
                <article className="member-row" key={member.number}>
                  <span className="member-number">{member.number}</span>
                  <div className="min-w-0">
                    <h3>{member.name}</h3>
                    <p className="mt-2 flex items-center gap-2 font-mono text-[10px] tracking-widest text-neon uppercase sm:text-xs">
                      <Guitar className="size-4 shrink-0" aria-hidden="true" />
                      {member.role}
                    </p>
                  </div>
                  <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:justify-self-end">
                    {member.description}
                  </p>
                  <ArrowUpRight className="member-arrow hidden xl:block" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="album" className="album-section" aria-labelledby="album-title">
          <div className="album-glow" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1400px]">
            <SectionLabel number="03">O álbum</SectionLabel>
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
              <div className="relative mx-auto w-full max-w-[580px]">
                <div className="album-cover">
                  <img
                    src="/images/album-aco-noturno.webp"
                    alt="Capa do álbum Aço Noturno: caveira cromada de óculos escuros diante de uma lua amarela e raios magenta"
                    className="aspect-square w-full object-cover"
                    width="1024"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="album-sticker" aria-label="Álbum de estreia">
                  <Disc3 aria-hidden="true" />
                  <span>Estreia</span>
                  <strong>1986</strong>
                </div>
                <span className="mt-5 block text-center font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                  Vinil • Fita cassete • Remaster digital
                </span>
              </div>

              <div>
                <p className="font-mono text-xs font-bold tracking-[0.28em] text-neon uppercase">
                  FA-001 • 8 faixas • 39 min
                </p>
                <h2
                  id="album-title"
                  className="mt-3 font-metal text-6xl leading-none text-foreground sm:text-8xl"
                >
                  Aço Noturno
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  O primeiro soco na mesa. Oito faixas sobre noites sem freio, liberdade e
                  resistência, gravadas ao vivo em apenas onze dias.
                </p>

                <ol className="mt-9 border-t border-foreground/20">
                  {tracks.map((track, index) => (
                    <li className="track-row" key={track.title}>
                      <span className="font-mono text-xs text-acid">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl font-bold uppercase sm:text-2xl">
                        {track.title}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {track.duration}
                      </span>
                    </li>
                  ))}
                </ol>

                <details className="group mt-7 border-y border-foreground/20 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-xs font-bold tracking-widest text-foreground uppercase">
                    Notas de gravação
                    <ChevronRight
                      className="size-5 text-acid transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                    Gravado no Estúdio Trovão, São Paulo. Produção de Caio Andrade e Fúria de Aço. A
                    voz de “Olhos do Trovão” foi captada em uma única tomada; os ruídos de chuva em
                    “Além da Meia-Noite” vieram da tempestade que interrompeu a última noite de
                    gravação.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section id="turne" className="section-shell" aria-labelledby="tour-title">
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <SectionLabel number="04">Turnê 2027</SectionLabel>
                <h2 id="tour-title" className="section-title">
                  A estrada
                  <span className="block text-neon">ainda queima.</span>
                </h2>
              </div>
              <div className="flex items-center gap-4 lg:justify-end">
                <CalendarDays className="size-10 text-acid" strokeWidth={1.4} aria-hidden="true" />
                <p className="max-w-sm font-mono text-xs leading-relaxed tracking-wider text-muted-foreground uppercase">
                  Quatro cidades. Quatro noites de alto voltagem. Prepare seus ouvidos.
                </p>
              </div>
            </div>

            <div className="mt-14 space-y-3">
              {tourDates.map((date) => (
                <article className="tour-row" key={`${date.day}-${date.city}`}>
                  <div className="tour-date">
                    <strong>{date.day}</strong>
                    <span>{date.month}</span>
                  </div>
                  <div className="min-w-0">
                    <h3>{date.city}</h3>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4 shrink-0 text-neon" aria-hidden="true" />
                      {date.venue}
                    </p>
                  </div>
                  <span className="tour-status">{date.status}</span>
                </article>
              ))}
            </div>
            <p className="mt-6 font-mono text-[10px] leading-relaxed tracking-wider text-muted-foreground uppercase">
              Datas conceituais da turnê fictícia. Nenhum ingresso está à venda.
            </p>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div className="scanlines" aria-hidden="true" />
          <Skull className="closing-skull" strokeWidth={0.7} aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-[1200px] text-center">
            <span className="font-mono text-xs font-bold tracking-[0.35em] text-acid uppercase">
              A lenda continua
            </span>
            <h2 id="closing-title" className="closing-title">
              O aço nunca
              <span className="chrome-text block">enferruja.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Enquanto houver uma guitarra ligada e alguém disposto a cantar mais alto, a Fúria de
              Aço continuará viva.
            </p>
            <a href="#inicio" className="metal-button metal-button-large mt-10">
              Voltar ao início
              <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer px-5 py-10 sm:px-8 lg:px-12">
        <div className="developer-sign">
          <span className="developer-sign-line" aria-hidden="true" />
          <div className="developer-sign-content">
            <span className="developer-emblem" aria-hidden="true">
              <Skull strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <span className="developer-kicker">Desenvolvido por</span>
              <p className="developer-name chrome-text">Christian Quirino</p>
            </div>
          </div>
          <span className="developer-sign-line" aria-hidden="true" />
        </div>

        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a href="#inicio" aria-label="Fúria de Aço — voltar ao início">
              <BrandMark />
            </a>
            <p className="mt-5 max-w-md font-mono text-[10px] leading-relaxed tracking-wider text-muted-foreground uppercase">
              Banda, pessoas, músicas e eventos fictícios. Projeto conceitual inspirado no heavy
              metal dos anos 80.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            © 1984–2027 • FA
          </p>
        </div>
      </footer>
    </div>
  );
}
