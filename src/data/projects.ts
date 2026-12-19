export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  liveUrl: string;
  image: string;
  isPrivateRepo: boolean;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "fl-pizza",
    title: "F.L Pizza",
    subtitle: "Cardápio digital e pedidos online para pizzaria",
    description:
      "Aplicação web responsiva com catálogo dividido por categorias, opção de montar pizza meio a meio, cálculo automático de taxa de entrega por distância e envio do pedido diretamente para o WhatsApp.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://fl-pizza.vercel.app/",
    image: "/projects/fl-pizza.jpg",
    isPrivateRepo: true,
    highlights: [
      "Catálogo dinâmico carregado a partir do banco de dados (Supabase)",
      "Fluxo de montagem de pizza meio a meio e combos",
      "Integração de pedido formatado para o WhatsApp",
    ],
  },
  {
    id: "glow-isa",
    title: "Glow Isa Clinic",
    subtitle: "Sistema de agendamento para clínica de estética",
    description:
      "Interface mobile-first desenvolvida para facilitar a escolha de serviços, visualização de duração e valores, e agendamento de horários de forma simples e elegante.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://glow-isa.vercel.app/",
    image: "/projects/glow-isa.png",
    isPrivateRepo: true,
    highlights: [
      "Layout focado em usabilidade no celular (mobile-first)",
      "Organização de serviços por categorias expansíveis (acordeão)",
      "Navegação clara entre Agendar, Combos e Informações",
    ],
  },
];