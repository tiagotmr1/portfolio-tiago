export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  repository: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "MOTRIX",
    category: "Sistema web",
    description: "Aplicação web desenvolvida para transformar processos de negócio em uma experiência digital mais organizada e eficiente.",
    technologies: ["TypeScript", "React", "Sistema web"],
    repository: "https://github.com/tiagotmr1/MOTRIX",
  },
  {
    title: "Sistema de Comandas",
    category: "Comércio e alimentação",
    description: "Sistema para organizar comandas, mesas e pedidos, ajudando estabelecimentos a controlar melhor sua operação.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/tiagotmr1/sistema-comandas",
  },
  {
    title: "Landing Page de Clínica",
    category: "Site institucional",
    description: "Página profissional para apresentar serviços, facilitar o contato e oferecer uma experiência responsiva aos visitantes.",
    technologies: ["TypeScript", "React", "Design responsivo"],
    repository: "https://github.com/tiagotmr1/psico-dev",
    demo: "https://clinica-estar-bem.vercel.app",
  },
];
