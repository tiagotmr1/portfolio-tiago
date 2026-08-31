"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Mail,
  MessageCircle,
  Workflow,
} from "lucide-react";
import {
  projects,
  projectFilters,
  type ProjectFilter,
} from "@/data/projects";

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.26c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.44 11.44 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .7Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.2 3.4a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.6v11.6H3.4V9Zm5.8 0h3.4v1.6h.05c.47-.9 1.62-1.85 3.34-1.85 3.57 0 4.23 2.35 4.23 5.4v6.45h-3.55v-5.72c0-1.36-.03-3.1-1.89-3.1-1.89 0-2.18 1.47-2.18 3v5.82H9.2V9Z" />
    </svg>
  );
}

const whatsappUrl = "https://wa.me/5567981650624";

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Todos");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Todos") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#inicio" aria-label="Ir para o início">
          TM<span>R</span>
        </a>

        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </div>

        <a
          className="nav-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Vamos conversar <ArrowUpRight size={16} />
        </a>
      </nav>

      <section id="inicio" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Disponível para novos projetos
          </p>

          <h1>
            Soluções digitais para fazer seu <em>negócio evoluir.</em>
          </h1>

          <p className="hero-text">
            Desenvolvo sistemas web, automações e integrações sob medida para
            comércios e negócios que querem organizar processos, melhorar o
            atendimento e vender mais.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Conheça meus projetos <ArrowUpRight size={18} />
            </a>
            <a
              className="button button-ghost"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Fale comigo <MessageCircle size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/tiagotmr1"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/tiago-de-morais-rocha-324b2126a/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="Ilustração abstrata de desenvolvimento de sistemas"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-card">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span className="code-muted">const</span>{" "}
            <span className="code-blue">solution</span> ={" "}
            <span className="code-yellow">{"{"}</span>
            <br />
            <span className="indent">
              problem: <b>"real"</b>,
            </span>
            <br />
            <span className="indent">
              result: <b>"efficient"</b>,
            </span>
            <br />
            <span className="indent">
              impact: <b>true</b>
            </span>
            <br />
            <span className="code-yellow">{"}"}</span>;
          </div>
          <div className="floating-badge badge-top">
            <Code2 size={16} /> Código com propósito
          </div>
          <div className="floating-badge badge-bottom">
            <CheckCircle2 size={16} /> Feito para funcionar
          </div>
        </div>
      </section>

      <section id="sobre" className="section container about-grid">
        <div>
          <p className="section-label">01 — Sobre mim</p>
          <h2>Tecnologia que resolve problemas reais.</h2>
        </div>

        <div className="about-copy">
          <p>
            Olá, eu sou <strong>Tiago de Morais Rocha</strong>, desenvolvedor
            web autônomo.
          </p>
          <p>
            Trabalho na criação de sistemas web, automações, integrações com
            APIs e ferramentas personalizadas para comércios e negócios.
          </p>
          <p>
            Meu objetivo é transformar processos manuais e ideias em aplicações
            simples, funcionais e eficientes.
          </p>
        </div>
      </section>

      <section id="servicos" className="section services-section">
        <div className="container">
          <p className="section-label">02 — O que eu faço</p>
          <h2>Soluções pensadas para o seu negócio.</h2>

          <div className="services-grid">
            <article>
              <Workflow size={24} />
              <h3>Automação de processos</h3>
              <p>
                Reduza tarefas repetitivas e ganhe tempo com fluxos
                automatizados.
              </p>
            </article>
            <article>
              <Code2 size={24} />
              <h3>Sistemas web</h3>
              <p>
                Aplicações sob medida para organizar sua operação e seus dados.
              </p>
            </article>
            <article>
              <ArrowUpRight size={24} />
              <h3>Integrações</h3>
              <p>
                Conecte ferramentas, APIs e canais em uma experiência única.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="projetos" className="section container">
        <div className="projects-heading">
          <div>
            <p className="section-label">03 — Projetos selecionados</p>
            <h2>Ideias transformadas em produtos.</h2>
          </div>
          <a
            className="text-link"
            href="https://github.com/tiagotmr1"
            target="_blank"
            rel="noreferrer"
          >
            Ver GitHub <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="project-filters" role="group" aria-label="Filtrar projetos">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <p className="project-count">
          Exibindo {filteredProjects.length} de {projects.length} projetos.
        </p>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-preview preview-${(index % 3) + 1}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="preview-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Código <GitHubIcon size={15} />
                    </a>
                  )}

                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Ver projeto <ExternalLink size={15} />
                    </a>
                  )}

                  {project.privateProject && !project.demo && (
                    <a href={whatsappUrl} target="_blank" rel="noreferrer">
                      Solicitar demonstração <MessageCircle size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section">
        <div className="container process-grid">
          <div>
            <p className="section-label">04 — Como trabalho</p>
            <h2>Do problema à solução.</h2>
          </div>

          <div className="process-list">
            <div>
              <span>01</span>
              <h3>Entender</h3>
              <p>Conheço sua necessidade e os objetivos do negócio.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Planejar</h3>
              <p>Defino a melhor estrutura, funcionalidades e integrações.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Desenvolver</h3>
              <p>Construo a solução com foco em clareza e qualidade.</p>
            </div>
            <div>
              <span>04</span>
              <h3>Publicar</h3>
              <p>Testo, publico e acompanho a evolução do projeto.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="contact-section">
        <div className="container contact-inner">
          <p className="section-label">05 — Vamos conversar</p>
          <h2>Tem uma ideia? Vamos tirar do papel.</h2>
          <p>
            Se você precisa de um site, sistema ou automação para o seu negócio,
            estou pronto para ouvir.
          </p>

          <div className="contact-actions">
            <a
              className="button button-primary"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Chamar no WhatsApp <MessageCircle size={18} />
            </a>
            <a
              className="button button-ghost"
              href="mailto:tiagomoraisrochatmr@gmail.com"
            >
              Enviar e-mail <Mail size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Tiago de Morais Rocha</span>
        <div>
          <a
            href="https://github.com/tiagotmr1"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/tiago-de-morais-rocha-324b2126a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:tiagomoraisrochatmr@gmail.com">E-mail</a>
        </div>
      </footer>
    </main>
  );
}