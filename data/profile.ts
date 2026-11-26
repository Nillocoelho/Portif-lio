import { contact } from "@/data/contact";
import type { ExperienceItem, ProjectItem, TechnologyCategory, WorkflowItem } from "@/types/portfolio";

export const profile = {
  name: "Danillo Coelho Barbosa",
  brand: "Dan Coelho",
  role: "Desenvolvedor de Software Pleno 1",
  location: "João Pessoa, PB",
  availability: "Novos projetos sob consulta",
  headline: "Desenvolvimento web que transforma ideias em soluções.",
  tagline: "Crio sites profissionais, landing pages e aplicações web para empresas e profissionais que desejam fortalecer sua presença digital e otimizar seus negócios.",
  resume: "/Curriculo-Danillo-Coelho-Full-Stack-Pleno-I.pdf",
  about: [
    "Sou Danillo Coelho, desenvolvedor de software com experiência no desenvolvimento, manutenção e evolução de aplicações web.",
    "Trabalho com interfaces, APIs, integrações e bancos de dados. A experiência em frontend e backend me permite acompanhar o projeto da interface que o cliente usa até os dados que o sistema precisa organizar.",
    "Antes de propor uma solução, procuro entender a rotina do negócio e o problema que a tecnologia precisa resolver.",
  ],
  qualifications: [
    "Desenvolvedor de Software Pleno 1",
    "Experiência em desenvolvimento Full Stack",
    "Graduação em Sistemas para Internet pelo IFPB",
    "Pós-graduação em Análise e Processamento de Dados pelo IFMG, em andamento",
  ],
};

export const technologies: TechnologyCategory[] = [
  { title: "Frontend", items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { title: "Backend", items: ["Java", "Spring Boot", "Python", "Django", "APIs REST"] },
  { title: "Banco de dados", items: ["PostgreSQL", "Supabase"] },
  { title: "Infraestrutura", items: ["Docker", "Git", "Deploy e gerenciamento de aplicações"] },
];

export const workflow: WorkflowItem[] = [
  { title: "Entendimento", description: "Conversamos sobre a necessidade e os objetivos do projeto." },
  { title: "Planejamento", description: "Definimos escopo, funcionalidades, prazo e investimento." },
  { title: "Desenvolvimento", description: "Desenvolvo a solução e apresento o progresso conforme o planejamento." },
  { title: "Entrega", description: "Realizo os ajustes previstos e entrego o projeto funcional." },
];

export const projects: ProjectItem[] = [
  {
    title: "Portfólio Dan Coelho",
    category: "Site",
    description: "Site profissional desenvolvido para apresentar meus serviços, reunir projetos e facilitar pedidos de orçamento.",
    highlights: ["Navegação responsiva", "Formulário integrado ao WhatsApp", "Metadados para busca e compartilhamento"],
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: { src: "/projects/portfolio.webp", alt: "Captura da página inicial do portfólio Dan Coelho", caption: "Captura do site" },
    demo: "#inicio",
    demoLabel: "Ver o site",
    github: contact.repository,
  },
  {
    title: "API de Controle Financeiro",
    category: "Backend e API",
    status: "Em desenvolvimento",
    description: "API REST para organizar receitas e despesas pessoais. O projeto tem endpoints iniciais e persistência em PostgreSQL.",
    highlights: ["Cadastro inicial de receitas e despesas", "Modelagem das entidades financeiras", "Organização do código em camadas"],
    nextSteps: ["Autenticação com JWT", "Categorias, filtros e validações", "Documentação OpenAPI", "Testes automatizados e configuração com Docker"],
    plannedTechs: ["JWT", "Swagger/OpenAPI", "Docker", "JUnit", "Mockito"],
    techs: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL"],
    image: { src: "/projects/api.webp", alt: "Diagrama de requisições para receitas e despesas e armazenamento no PostgreSQL", caption: "Diagrama ilustrativo" },
  },
  {
    title: "FinanTech",
    category: "Mobile",
    status: "Projeto pessoal",
    description: "Aplicativo de controle financeiro para registrar e acompanhar despesas mensais com armazenamento local.",
    highlights: ["Cadastro, edição e filtros de despesas", "Resumo mensal e controle de pagamentos", "Lembretes locais e uso offline"],
    techs: ["Flutter", "Dart", "SQLite", "SharedPreferences", "Notificações locais"],
    image: { src: "/projects/finantech.webp", alt: "Mockup ilustrativo de uma tela móvel com resumo mensal e lista de despesas", caption: "Mockup ilustrativo" },
    github: "https://github.com/Nillocoelho/FinanTech",
    readme: "https://github.com/Nillocoelho/FinanTech#readme",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "WayHub",
    role: profile.role,
    period: "2026 — Atual",
    summary: "Desenvolvimento e evolução de aplicações web com atuação em frontend, backend e infraestrutura.",
    highlights: ["Interfaces com React e TypeScript", "APIs, automações e integrações", "PostgreSQL e Supabase", "Docker, Linux e publicação de aplicações"],
  },
  {
    company: "Soft Performance",
    role: "Desenvolvedor de Software",
    period: "2025 — 2026",
    summary: "Desenvolvimento e manutenção de aplicações corporativas em colaboração com times de produto, QA e engenharia.",
    highlights: ["Evolução de endpoints REST", "Integração e sincronização de dados", "Análise de requisitos, testes e documentação"],
  },
  {
    company: "ASSERT",
    role: "Estagiário em Desenvolvimento de Software",
    period: "2024 — 2025",
    summary: "Apoio no desenvolvimento e na manutenção de sistemas com acompanhamento técnico.",
    highlights: ["Frontend e backend", "Versionamento com Git", "Documentação e testes"],
  },
];
