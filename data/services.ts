import type { ServiceItem } from "@/types/portfolio";

export const services: ServiceItem[] = [
  {
    id: "institutional",
    title: "Sites institucionais",
    description: "Apresente seu negócio em um site profissional que transmite confiança e facilita o contato com clientes.",
    features: ["Páginas institucionais e apresentação de serviços", "Localização, informações comerciais e WhatsApp", "Layout adaptado a celulares e computadores"],
    message: "Olá, Danillo! Gostaria de solicitar um orçamento para desenvolver um site institucional.",
  },
  {
    id: "landing",
    title: "Landing pages",
    description: "Divulgue um produto, serviço ou campanha com uma página que orienta o visitante a entrar em contato.",
    features: ["Apresentação de benefícios e detalhes da oferta", "Formulário, WhatsApp e chamadas para ação", "Design responsivo"],
    message: "Olá, Danillo! Tenho interesse em desenvolver uma landing page.",
  },
  {
    id: "system",
    title: "Sistemas web e dashboards",
    description: "Organize informações, automatize tarefas e acompanhe a operação do seu negócio em um só lugar.",
    features: ["Painéis administrativos e indicadores", "Login e gestão de cadastros", "Integrações com as ferramentas que você usa"],
    message: "Olá, Danillo! Gostaria de conversar sobre um sistema personalizado.",
  },
  {
    id: "integration",
    title: "APIs e integrações",
    description: "Conecte as ferramentas que você já usa para compartilhar dados e reduzir tarefas manuais.",
    features: ["Desenvolvimento de APIs REST", "Conexão com serviços externos e bancos de dados", "Automação da troca de informações entre sistemas"],
    message: "Olá, Danillo! Gostaria de solicitar um orçamento para uma API ou integração entre sistemas.",
  },
];
