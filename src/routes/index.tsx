import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, ArrowDown, ArrowRight, Menu, X, MessageCircle, Check, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories, filterProjects, projectCategory, type Project } from '@/lib/portfolio';
import { projects } from '@/lib/projects';
import { instagramUrl, quotationUrl, whatsappNumber } from '@/lib/contact';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'CASTRO DESIGN — Identidade visual & direção de arte' },
      {
        name: 'description',
        content:
          'Estúdio criativo de branding, identidade visual, artes esportivas e design gráfico. Conheça a assinatura CASTRO DESIGN e vamos transformar seu próximo projeto.',
      },
      { property: 'og:title', content: 'CASTRO DESIGN — Design com intenção. Marcas com presença.' },
      {
        property: 'og:description',
        content: 'Estratégia, estética e personalidade em cada projeto. Conheça o estúdio e explore nosso portfólio criativo.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Index,
});

const navLinks = [
  ['A Marca', '#marca'],
  ['Especialidades', '#especialidades'],
  ['Portfólio', '#portfolio'],
  ['Processo', '#processo'],
] as const;

const specialties = [
  {
    title: 'IDENTIDADE VISUAL',
    description:
      'Sistemas visuais completos. Logotipos, monogramas, tipografia e manuais que traduzem a essência da sua marca.',
  },
  {
    title: 'BRANDING',
    description:
      'Posicionamento estratégico, arquitetura de marca e uma linguagem visual consistente em cada ponto de contato.',
  },
  {
    title: 'ARTES ESPORTIVAS',
    description:
      'A energia do esporte em imagens. Matchdays, uniformes e campanhas de alto impacto para clubes e atletas.',
  },
  {
    title: 'DESIGN GRÁFICO',
    description:
      'Key visuals, materiais impressos, social media e peças que combinam precisão técnica e presença visual.',
  },
];

const steps = [
  {
    title: 'Briefing & imersão',
    description:
      'Escutamos, investigamos e entendemos o que torna seu projeto único. O ponto de partida é a sua essência.',
  },
  {
    title: 'Conceito & direção',
    description:
      'Transformamos descobertas em um caminho criativo. Estratégia, referências e intenção antes de cada traço.',
  },
  {
    title: 'Criação & refinamento',
    description:
      'A ideia ganha forma. Exploramos, testamos e refinamos cada detalhe até encontrar a expressão certa.',
  },
  {
    title: 'Entrega & guia de uso',
    description:
      'Tudo pronto para ganhar o mundo. Arquivos organizados e orientações claras para uma aplicação consistente.',
  },
];

function Kicker({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-kicker mono">
      <span>{number} /</span>
      <span>{children}</span>
    </div>
  );
}

function Index() {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState('');
  const [prepared, setPrepared] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function startFromCase(project: Project) {
    setCategory(projectCategory(project));
    setSelected(null);
    setPrepared(null);
    window.setTimeout(() => contactRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = quotationUrl({
      name: String(data.get('name') ?? ''),
      contact: String(data.get('contact') ?? ''),
      category,
      details: String(data.get('details') ?? ''),
    });
    setPrepared(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="site-shell">
      <header className="site-nav">
        <div className="container nav-inner">
          <a className="brand" href="#inicio" aria-label="CASTRO DESIGN — início">
            <img src="/logo-castro.png" alt="Logo CASTRO DESIGN" />
            <div className="brand-name">
              CASTRO DESIGN<span>ESTÚDIO CRIATIVO</span>
            </div>
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navLinks.map(([name, href]) => (
              <a key={href} href={href}>
                {name}
              </a>
            ))}
          </nav>
          <Button asChild variant="studioOutline" className="nav-cta">
            <a href="#contato">
              Iniciar projeto <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="studioLink"
            size="icon"
            className="menu-toggle"
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </Button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero grain">
          <div className="container hero-content">
            <div className="hero-index mono">
              EST. 2026
              <br />
              INDEPENDENTE POR ESSÊNCIA
            </div>
            <div className="hero-topline mono">CRIANDO IDEIAS. TRANSFORMANDO PROJETOS.</div>
            <h1>
              DESIGN COM
              <br />
              <span className="outline-type">INTENÇÃO.</span>
              <br />
              MARCAS COM
              <br />
              PRESENÇA.
            </h1>
            <p className="hero-description">
              Estratégia, estética e personalidade.
              <br />
              Somos a CASTRO DESIGN. Um estúdio criativo que transforma ideias em marcas que deixam sua assinatura.
            </p>
            <div className="hero-actions">
              <Button variant="studio" asChild>
                <a href="#portfolio">
                  Explorar portfólio <ArrowUpRight />
                </a>
              </Button>
              <Button variant="studioOutline" asChild>
                <a href="#contato">
                  Solicitar orçamento <ArrowUpRight />
                </a>
              </Button>
            </div>
            <img className="hero-monogram" src="/logo-castro.png" alt="" aria-hidden="true" />
            <a className="hero-signature" href="#marca">
              <span className="mono">
                ESTRATÉGIA & ESTÉTICA
                <br />
                EM CADA DETALHE
              </span>
              <div className="circle-arrow">
                <ArrowUpRight />
              </div>
            </a>
          </div>
          <div className="hero-bottom">
            <div className="container hero-bottom-inner">
              <div className="disciplines mono">
                <b>BRANDING</b>
                <i>◆</i>
                <b>IDENTIDADE VISUAL</b>
                <i>◆</i>
                <b>ARTES ESPORTIVAS</b>
                <i>◆</i>
                <b>DESIGN GRÁFICO</b>
              </div>
              <a className="scroll-note mono" href="#marca">
                CONTINUE EXPLORANDO <ArrowDown size={13} />
              </a>
            </div>
          </div>
        </section>

        <section id="marca" className="section paper-section grain">
          <span className="crosshair cross-top" aria-hidden="true">
            +
          </span>
          <span className="crosshair cross-bottom" aria-hidden="true">
            +
          </span>
          <div className="container reveal">
            <Kicker number="01">A MARCA</Kicker>
            <div className="manifesto-grid">
              <h2 className="section-heading manifesto-heading">
                NÃO É SÓ
                <br />
                SOBRE DESIGN.
                <br />
                <em>
                  É SOBRE O QUE
                  <br />
                  ELE PROVOCA.
                </em>
              </h2>
              <div className="manifesto-copy">
                <p>
                  Acreditamos que uma marca forte nasce do encontro entre <strong>estratégia e expressão.</strong> Que
                  cada detalhe tem um propósito. E que o bom design não apenas se vê — se sente.
                </p>
                <p className="mt-5">
                  Na CASTRO DESIGN, unimos pensamento estratégico, estética de alto impacto e acabamento impecável para
                  transformar ideias em identidades fortes, autênticas e memoráveis.
                </p>
                <div className="pillars">
                  <div>
                    <span>01.</span>
                    <p className="mono">
                      DIREÇÃO
                      <br />
                      CRIATIVA
                    </p>
                  </div>
                  <div>
                    <span>02.</span>
                    <p className="mono">
                      IDENTIDADE
                      <br />
                      EXCLUSIVA
                    </p>
                  </div>
                  <div>
                    <span>03.</span>
                    <p className="mono">
                      ENTREGA
                      <br />
                      COMPLETA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="especialidades" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <Kicker number="02">ESPECIALIDADES</Kicker>
                <h2 className="section-heading">
                  DIFERENTES FRENTES.
                  <br />A MESMA ASSINATURA.
                </h2>
              </div>
              <p className="section-aside">
                Do primeiro conceito ao último detalhe.
                <br />
                Design pensado para o seu próximo passo.
              </p>
            </div>
            <div className="specialty-list">
              {specialties.map((specialty, index) => (
                <a
                  href="#contato"
                  className="specialty"
                  key={specialty.title}
                  onClick={() => {
                    setCategory(categories[index] ?? '');
                    setPrepared(null);
                  }}
                >
                  <span className="specialty-number mono">0{index + 1}</span>
                  <h3>{specialty.title}</h3>
                  <p>{specialty.description}</p>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="section portfolio-section">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <Kicker number="03">PORTFÓLIO SELECIONADO</Kicker>
                <h2 className="section-heading">
                  IDEIAS QUE
                  <br />
                  GANHARAM FORMA.
                </h2>
              </div>
              <span className="mono text-muted-foreground">SELEÇÃO CRIATIVA / 2026</span>
            </div>
            <div className="filters" role="group" aria-label="Filtrar projetos">
              {['Todos', ...categories].map((item) => (
                <Button
                  variant="studioLink"
                  className="filter"
                  key={item}
                  data-active={filter === item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
            <div className="project-grid">
              {filterProjects(projects, filter).map((project) => (
                <article className="project-item" key={project.id}>
                  <Button
                    variant="project"
                    aria-label={`Ver projeto ${project.title}`}
                    onClick={() => setSelected(project)}
                  >
                    <div className="project-image">
                      <img src={project.image} alt={project.subtitle} loading="lazy" />
                      <div className="project-hover">
                        <span>
                          EXPLORAR PROJETO <ArrowUpRight />
                        </span>
                      </div>
                    </div>
                    <div className="project-info">
                      <div>
                        <h3>{project.title}</h3>
                        <p className="mono">{project.category} / 2026</p>
                      </div>
                      <ArrowUpRight size={20} />
                    </div>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="processo" className="section process-section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <Kicker number="04">PROCESSO CRIATIVO</Kicker>
                <h2 className="section-heading">INTENÇÃO EM CADA ETAPA.</h2>
              </div>
              <p className="section-aside">
                Um caminho claro. Uma construção em conjunto.
                <br />
                Nada aqui acontece por acaso.
              </p>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => (
                <div className="process-step" key={step.title}>
                  <div className="step-top mono">
                    <span>0{index + 1}</span>
                    {index < 3 ? <ArrowRight size={16} /> : <Check size={16} />}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" ref={contactRef} className="section paper-section grain">
          <span className="crosshair cross-top" aria-hidden="true">
            +
          </span>
          <span className="crosshair cross-bottom" aria-hidden="true">
            +
          </span>
          <div className="container reveal">
            <Kicker number="05">CONTATO & ORÇAMENTO</Kicker>
            <div className="contact-grid">
              <div>
                <h2 className="section-heading contact-heading">
                  VAMOS TIRAR
                  <br />
                  SEU PROJETO
                  <br />
                  <em>DO PAPEL.</em>
                </h2>
                <p className="contact-copy">
                  Boas ideias merecem uma boa execução.
                  <br />
                  Conte o que você tem em mente. Vamos construir o próximo capítulo da sua marca.
                </p>
                <Button variant="studio" asChild className="contact-whatsapp">
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> Vamos conversar <ArrowUpRight />
                  </a>
                </Button>
                <div className="social-links">
                  <Button asChild variant="studioLink">
                    <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                      Instagram <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </div>
              <form className="contact-form" ref={formRef} onSubmit={submit}>
                <div className="form-row">
                  <label className="form-field">
                    <span className="mono">SEU NOME</span>
                    <input
                      name="name"
                      placeholder="Como podemos te chamar?"
                      autoComplete="name"
                      required
                      maxLength={120}
                    />
                  </label>
                  <label className="form-field">
                    <span className="mono">E-MAIL OU WHATSAPP</span>
                    <input
                      name="contact"
                      placeholder="Seu melhor contato"
                      autoComplete="email"
                      required
                      maxLength={160}
                    />
                  </label>
                </div>
                <label className="form-field">
                  <span className="mono">TIPO DE PROJETO</span>
                  <select
                    name="category"
                    required
                    value={category}
                    onChange={(event) => {
                      setCategory(event.target.value);
                      setPrepared(null);
                    }}
                  >
                    <option value="" disabled>
                      Selecione uma especialidade
                    </option>
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-field">
                  <span className="mono">SOBRE O SEU PROJETO</span>
                  <textarea
                    name="details"
                    placeholder="Sua ideia, seus objetivos e o que podemos criar juntos..."
                    required
                    maxLength={4000}
                  />
                </label>
                <div className="form-bottom">
                  <p>
                    Seu próximo projeto começa
                    <br />
                    com uma boa conversa.
                  </p>
                  <Button variant="studio" type="submit">
                    Solicitar orçamento <ArrowUpRight />
                  </Button>
                </div>
                {prepared && (
                  <div role="status" className="form-notice">
                    <strong>Seu briefing está pronto.</strong>
                    <p>Finalize o envio da mensagem no WhatsApp para iniciar nossa conversa.</p>
                    <Button asChild variant="studioLink" className="mt-3">
                      <a href={prepared} target="_blank" rel="noopener noreferrer">
                        Continuar no WhatsApp <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a href="#inicio" aria-label="CASTRO DESIGN — voltar ao início">
              <img className="footer-logo" src="/logo-castro.png" alt="Logo CASTRO DESIGN" />
            </a>
            <p className="footer-slogan">
              CRIANDO IDEIAS.
              <br />
              TRANSFORMANDO PROJETOS.
            </p>
            <nav className="footer-links" aria-label="Navegação do rodapé">
              <a href="#marca">A marca</a>
              <a href="#portfolio">Portfólio</a>
              <a href="#contato">
                Contato <ArrowUpRight className="inline" size={12} />
              </a>
            </nav>
          </div>
          <div className="footer-bottom mono">
            <span>© 2026 CASTRO DESIGN. TODOS OS DIREITOS RESERVADOS.</span>
            <a href="#inicio">
              FEITO COM INTENÇÃO. <ArrowUpRight className="inline" size={10} />
            </a>
          </div>
        </div>
      </footer>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="full-dialog-overlay" />
          <Dialog.Content className="full-dialog">
            <Dialog.Close asChild>
              <Button className="dialog-close" variant="studioLink" size="icon" aria-label="Fechar projeto">
                <X />
              </Button>
            </Dialog.Close>
            {selected && (
              <div className="case-inner">
                <p className="case-meta mono">PROJETO SELECIONADO / {selected.category} / 2026</p>
                <Dialog.Title className="case-title">{selected.title}</Dialog.Title>
                <Dialog.Description className="case-summary">{selected.subtitle}</Dialog.Description>
                <img className="case-image" src={selected.image} alt={selected.title} />
                <div className="case-details">
                  <div>
                    <h3>O desafio.</h3>
                    <p>{selected.challenge}</p>
                  </div>
                  <div>
                    <h3>A solução.</h3>
                    <p>{selected.solution}</p>
                  </div>
                </div>
                <p className="mono">PALETA DO PROJETO</p>
                <div className="case-palette" style={{ flexWrap: 'wrap' }}>
                  {selected.palette.map((tone) => (
                    <div className="palette-chip" key={`${tone.name}-${tone.hex}`}>
                      <span className="palette-swatch" style={{ backgroundColor: tone.hex }} />
                      <span>
                        {tone.name} <span className="text-muted-foreground">({tone.hex})</span>
                      </span>
                    </div>
                  ))}
                </div>
                <Button variant="studio" onClick={() => startFromCase(selected)}>
                  Quero um projeto nesse nível <ArrowUpRight />
                </Button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="full-dialog-overlay" />
          <Dialog.Content className="full-dialog mobile-menu">
            <Dialog.Title className="mobile-menu-title mono">CASTRO DESIGN / NAVEGAÇÃO</Dialog.Title>
            <Dialog.Description className="sr-only">Explore o estúdio e inicie seu projeto.</Dialog.Description>
            <Dialog.Close asChild>
              <Button className="dialog-close" variant="studioLink" size="icon" aria-label="Fechar menu">
                <X />
              </Button>
            </Dialog.Close>
            {navLinks.map(([name, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                {name} <ArrowUpRight className="inline" size={25} />
              </a>
            ))}
            <Button asChild variant="studio" className="mt-6">
              <a href="#contato" onClick={() => setMenuOpen(false)}>
                Iniciar projeto <Plus />
              </a>
            </Button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}