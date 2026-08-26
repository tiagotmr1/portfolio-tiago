import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Github, Linkedin, Mail, MessageCircle, Workflow } from "lucide-react";
import { projects } from "@/data/projects";

const whatsappUrl = "https://wa.me/5567981650624";

export function PortfolioPage() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#inicio">TM<span>R</span></a>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </div>
        <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Vamos conversar <ArrowUpRight size={16} /></a>
      </nav>

      <section id="inicio" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Disponível para novos projetos</p>
          <h1>Soluções digitais para fazer seu <em>negócio evoluir.</em></h1>
          <p className="hero-text">Desenvolvo sistemas web, automações e integrações sob medida para comércios e negócios que querem organizar processos, melhorar o atendimento e vender mais.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">Conheça meus projetos <ArrowUpRight size={18} /></a>
            <a className="button button-ghost" href={whatsappUrl} target="_blank" rel="noreferrer">Fale comigo <MessageCircle size={18} /></a>
          </div>
          <div className="social-links">
            <a href="https://github.com/tiagotmr1" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href="https://www.linkedin.com/in/tiago-de-morais-rocha-324b2126a/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustração abstrata de desenvolvimento de sistemas">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="code-card"><div className="window-dots"><i /><i /><i /></div><span className="code-muted">const</span> <span className="code-blue">solution</span> = <span className="code-yellow">{`{`}</span><br /><span className="indent">problem: <b>"real"</b>,</span><br /><span className="indent">result: <b>"efficient"</b>,</span><br /><span className="indent">impact: <b>true</b></span><br /><span className="code-yellow">{`}`}</span>;</div>
          <div className="floating-badge badge-top"><Code2 size={16} /> Código com propósito</div>
          <div className="floating-badge badge-bottom"><CheckCircle2 size={16} /> Feito para funcionar</div>
        </div>
      </section>

      <section id="sobre" className="section container about-grid">
        <div><p className="section-label">01 — Sobre mim</p><h2>Tecnologia que resolve problemas reais.</h2></div>
        <div className="about-copy"><p>Olá, eu sou <strong>Tiago de Morais Rocha</strong>, desenvolvedor web autônomo.</p><p>Trabalho na criação de sistemas web, automações, integrações com APIs e ferramentas personalizadas para comércios e negócios.</p><p>Meu objetivo é transformar processos manuais e ideias em aplicações simples, funcionais e eficientes.</p></div>
      </section>

      <section id="servicos" className="section services-section"><div className="container"><p className="section-label">02 — O que eu faço</p><h2>Soluções pensadas para o seu negócio.</h2><div className="services-grid"><article><Workflow size={24} /><h3>Automação de processos</h3><p>Reduza tarefas repetitivas e ganhe tempo com fluxos automatizados.</p></article><article><Code2 size={24} /><h3>Sistemas web</h3><p>Aplicações sob medida para organizar sua operação e seus dados.</p></article><article><ArrowUpRight size={24} /><h3>Integrações</h3><p>Conecte ferramentas, APIs e canais em uma experiência única.</p></article></div></div></section>

      <section id="projetos" className="section container"><div className="projects-heading"><div><p className="section-label">03 — Projetos selecionados</p><h2>Ideias transformadas em produtos.</h2></div><a className="text-link" href="https://github.com/tiagotmr1" target="_blank" rel="noreferrer">Ver GitHub <ArrowUpRight size={16} /></a></div><div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.title}><div className={`project-preview preview-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span><div className="preview-lines"><i /><i /><i /></div></div><div className="project-content"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="project-links"><a href={project.repository} target="_blank" rel="noreferrer">Código <Github size={15} /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Ver projeto <ExternalLink size={15} /></a>}</div></div></article>)}</div></section>

      <section className="section process-section"><div className="container process-grid"><div><p className="section-label">04 — Como trabalho</p><h2>Do problema à solução.</h2></div><div className="process-list"><div><span>01</span><h3>Entender</h3><p>Conheço sua necessidade e os objetivos do negócio.</p></div><div><span>02</span><h3>Planejar</h3><p>Defino a melhor estrutura, funcionalidades e integrações.</p></div><div><span>03</span><h3>Desenvolver</h3><p>Construo a solução com foco em clareza e qualidade.</p></div><div><span>04</span><h3>Publicar</h3><p>Testo, publico e acompanho a evolução do projeto.</p></div></div></div></section>

      <section id="contato" className="contact-section"><div className="container contact-inner"><p className="section-label">05 — Vamos conversar</p><h2>Tem uma ideia? Vamos tirar do papel.</h2><p>Se você precisa de um site, sistema ou automação para o seu negócio, estou pronto para ouvir.</p><div className="contact-actions"><a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Chamar no WhatsApp <MessageCircle size={18} /></a><a className="button button-ghost" href="mailto:tiagomoraisrochatmr@gmail.com">Enviar e-mail <Mail size={18} /></a></div></div></section>

      <footer className="footer container"><span>© {new Date().getFullYear()} Tiago de Morais Rocha</span><div><a href="https://github.com/tiagotmr1" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/tiago-de-morais-rocha-324b2126a/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:tiagomoraisrochatmr@gmail.com">E-mail</a></div></footer>
    </main>
  );
}
