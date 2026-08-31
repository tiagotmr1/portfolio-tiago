export type ProjectCategory =
  | "Sistemas Web"
  | "Landing Pages"
  | "Automações";

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  repository?: string;
  demo?: string;
  privateProject?: boolean;
};

export const projectFilters = [
  "Todos",
  "Sistemas Web",
  "Landing Pages",
  "Automações",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    title: "MOTRIX",
    category: "Sistemas Web",
    description:
      "Sistema de gestão para oficina e auto center, desenvolvido para organizar atendimentos, clientes, veículos, orçamentos, estoque e processos operacionais.",
    technologies: ["TypeScript", "Next.js", "Supabase"],
    repository: "https://github.com/tiagotmr1/MOTRIX",
  },
  {
    title: "Sistema de Comandas",
    category: "Sistemas Web",
    description:
      "Sistema para organizar comandas, mesas, pedidos e a operação de estabelecimentos de alimentação.",
    technologies: ["HTML", "CSS", "JavaScript"],
    privateProject: true,
  },
  {
    title: "PlanCred V2",
    category: "Sistemas Web",
    description:
      "Plataforma de captação e acompanhamento de leads comerciais, com painel para organizar contatos e apoiar o processo de vendas.",
    technologies: ["TypeScript", "Next.js", "Supabase"],
    demo: "https://plancred-v2.vercel.app",
    privateProject: true,
  },
  {
    title: "Sistema de Agendamento de Salas",
    category: "Sistemas Web",
    description:
      "Aplicação para reserva e gestão de salas de reunião, facilitando a organização da agenda e do uso dos espaços.",
    technologies: ["JavaScript", "Sistema de agendamento", "Interface web"],
    repository: "https://github.com/tiagotmr1/salas-app",
  },
  {
    title: "Landing Page de Clínica",
    category: "Landing Pages",
    description:
      "Landing page profissional para clínica, criada para apresentar serviços, facilitar o contato e direcionar visitantes para o agendamento.",
    technologies: ["TypeScript", "React", "Design responsivo"],
    demo: "https://clinica-estar-bem.vercel.app",
    privateProject: true,
  },
  {
    title: "VetCoração",
    category: "Landing Pages",
    description:
      "Site institucional responsivo para clínica veterinária, com serviços, horários, contato, formulário e localização no Google Maps.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/tiagotmr1/Clinica-Veterinaria",
  },
  {
    title: "Convite de Casamento",
    category: "Landing Pages",
    description:
      "Experiência digital personalizada para convite de casamento, com visual temático e navegação pensada para convidados.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/tiagotmr1/ConviteCasamento",
    demo: "https://convite-casamento-alpha.vercel.app",
  },
  {
    title: "Projeto Linktree",
    category: "Landing Pages",
    description:
      "Página de links personalizada para reunir redes sociais, contatos e canais importantes em uma única experiência responsiva.",
    technologies: ["HTML", "CSS", "Responsivo"],
    repository: "https://github.com/tiagotmr1/projeto-Linktree",
  },
  {
    title: "Bot de Promoções",
    category: "Automações",
    description:
      "Projeto de automação voltado ao acompanhamento e à divulgação de promoções, mostrando a aplicação de tecnologia em fluxos repetitivos.",
    technologies: ["Automação", "Integrações", "Lógica"],
    repository: "https://github.com/tiagotmr1/bot_promocoes",
  },
];