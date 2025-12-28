
export type Language = 'en' | 'es' | 'pt';

export const translations = {
  en: {
    nav: {
      home: "Home",
      history: "History",
      howItWorks: "How it Works",
      focus: "Focus",
      support: "Support",
      contact: "Contact"
    },
    hero: {
      version: "Version 2.0 Now Live",
      title: "Unleash Productivity with",
      titleAccent: "Nature-Inspired AI",
      subtext: "NexusMind bridges the gap between complex workflows and seamless execution. Built for teams who value speed, precision, and simplicity.",
      ctaPrimary: "See How It Works",
      ctaSecondary: "Support Project"
    },
    history: {
      title: "Our Journey",
      subtext: "From a weekend project to a global movement. Explore the milestones that shaped NexusMind.",
      events: [
        { year: "2021", title: "The Spark", description: "Born in a small garage in Berlin, NexusMind started as a simple script to automate repetitive tasks." },
        { year: "2022", title: "Alpha Release", description: "First 500 beta testers helped us refine the core engine, leading to a 40% efficiency boost." },
        { year: "2023", title: "Going Global", description: "NexusMind was adopted by 20+ creative agencies worldwide as their primary tool." },
        { year: "2024", title: "The AI Revolution", description: "Integrated advanced neural processing to allow NexusMind to predict user needs." }
      ]
    },
    howItWorks: {
      title: "Simple yet powerful logic",
      description: "NexusMind takes the complexity out of automation. We've built a system that feels natural to humans but speaks fluently to machines.",
      steps: [
        { title: "Connect", desc: "Link your favorite apps and data sources with one-click integrations." },
        { title: "Define", desc: "Use our visual logic builder to map out your ideal workflow path." },
        { title: "Optimize", desc: "Our AI engine analyzes bottlenecks and suggests real-time improvements." }
      ]
    },
    features: {
      title: "Versatility & Precision",
      filters: { all: "All", useCase: "Use Case", focusArea: "Focus Area" },
      items: [
        { title: "Project Management", desc: "Sync timelines across different tools automatically." },
        { title: "Data Migration", desc: "Move bulk data between cloud providers without packet loss." },
        { title: "E-commerce Automation", desc: "Automate inventory updates and customer follow-ups." },
        { title: "Performance First", desc: "Optimized core for millisecond response times." },
        { title: "Privacy Focused", desc: "E2E encryption for all data processed." },
        { title: "Scalable Architecture", desc: "Built to handle millions of requests without breaking." }
      ]
    },
    donation: {
      title: "Fuel the Innovation",
      description: "NexusMind is a community-first project. Your donations help us keep the servers running and stay independent.",
      tiers: [
        { name: "Supporter", amount: "5", btn: "Donate $5" },
        { name: "Enthusiast", amount: "25", btn: "Donate $25" },
        { name: "Visionary", amount: "100", btn: "Donate $100" }
      ],
      benefits: {
        supporter: ["Priority feature requests", "Supporter badge", "Monthly newsletter"],
        enthusiast: ["All Supporter benefits", "Early access to Beta", "NexusMind Stickers"],
        visionary: ["All Enthusiast benefits", "Private 1:1 onboarding", "Custom integration"]
      }
    },
    contact: {
      title: "Let's talk!",
      subtext: "Have questions about integrations or enterprise pricing? Drop us a line.",
      form: {
        name: "Full Name",
        email: "Email Address",
        message: "Message",
        btn: "Send Message",
        placeholderName: "John Doe",
        placeholderEmail: "john@nexusmind.ai",
        placeholderMsg: "How can we help?"
      },
      direct: "Direct Contact"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      history: "Historia",
      howItWorks: "Cómo Funciona",
      focus: "Enfoque",
      support: "Soporte",
      contact: "Contacto"
    },
    hero: {
      version: "Versión 2.0 ya disponible",
      title: "Libere la productividad con",
      titleAccent: "IA inspirada en la naturaleza",
      subtext: "NexusMind cierra la brecha entre flujos de trabajo complejos y la ejecución fluida. Diseñado para equipos que valoran la velocidad y la precisión.",
      ctaPrimary: "Ver cómo funciona",
      ctaSecondary: "Apoyar proyecto"
    },
    history: {
      title: "Nuestra Trayectoria",
      subtext: "De un proyecto de fin de semana a un movimiento global. Explore los hitos de NexusMind.",
      events: [
        { year: "2021", title: "La Chispa", description: "Nacido en un pequeño garaje en Berlín, comenzó como un script para automatizar tareas repetitivas." },
        { year: "2022", title: "Lanzamiento Alpha", description: "Los primeros 500 beta testers ayudaron a refinar el motor central." },
        { year: "2023", title: "Expansión Global", description: "NexusMind fue adoptado por más de 20 agencias creativas en todo el mundo." },
        { year: "2024", title: "Revolución de IA", description: "Procesamiento neuronal avanzado para predecir las necesidades del usuario." }
      ]
    },
    howItWorks: {
      title: "Lógica simple pero potente",
      description: "NexusMind elimina la complejidad de la automatización. Construimos un sistema que se siente natural.",
      steps: [
        { title: "Conectar", desc: "Vincule sus aplicaciones favoritas con integraciones de un solo clic." },
        { title: "Definir", desc: "Use nuestro constructor visual para trazar su flujo de trabajo ideal." },
        { title: "Optimizar", desc: "Nuestra IA analiza cuellos de botella y sugiere mejoras en tiempo real." }
      ]
    },
    features: {
      title: "Versatilidad y Precisión",
      filters: { all: "Todo", useCase: "Caso de Uso", focusArea: "Área de Enfoque" },
      items: [
        { title: "Gestión de Proyectos", desc: "Sincronice cronogramas entre diferentes herramientas automáticamente." },
        { title: "Migración de Datos", desc: "Mueva datos masivos entre nubes sin pérdida de paquetes." },
        { title: "Automatización E-commerce", desc: "Automatice actualizaciones de inventario y seguimiento de clientes." },
        { title: "Rendimiento Primero", desc: "Núcleo optimizado para tiempos de respuesta de milisegundos." },
        { title: "Privacidad", desc: "Cifrado E2E para todos los datos procesados." },
        { title: "Arquitectura Escalable", desc: "Diseñado para manejar millones de solicitudes." }
      ]
    },
    donation: {
      title: "Impulsa la Innovación",
      description: "NexusMind es un proyecto centrado en la comunidad. Sus donaciones nos ayudan a mantener los servidores.",
      tiers: [
        { name: "Seguidor", amount: "5", btn: "Donar $5" },
        { name: "Entusiasta", amount: "25", btn: "Donar $25" },
        { name: "Visionario", amount: "100", btn: "Donar $100" }
      ],
      benefits: {
        supporter: ["Prioridad en funciones", "Insignia de seguidor", "Boletín mensual"],
        enthusiast: ["Beneficios de Seguidor", "Acceso temprano a Beta", "Stickers NexusMind"],
        visionary: ["Beneficios de Entusiasta", "Onboarding privado 1:1", "Integración personalizada"]
      }
    },
    contact: {
      title: "¡Hablemos!",
      subtext: "¿Preguntas sobre integraciones o precios? Escríbanos.",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        message: "Mensaje",
        btn: "Enviar Mensaje",
        placeholderName: "Juan Pérez",
        placeholderEmail: "juan@nexusmind.ai",
        placeholderMsg: "¿Cómo podemos ayudar?"
      },
      direct: "Contacto Directo"
    }
  },
  pt: {
    nav: {
      home: "Início",
      history: "História",
      howItWorks: "Como Funciona",
      focus: "Foco",
      support: "Suporte",
      contact: "Contato"
    },
    hero: {
      version: "Versão 2.0 já disponível",
      title: "Libere a produtividade com",
      titleAccent: "IA Inspirada na Natureza",
      subtext: "O NexusMind preenche a lacuna entre fluxos de trabalho complexos e execução perfeita. Feito para equipes que valorizam velocidade e precisão.",
      ctaPrimary: "Veja como funciona",
      ctaSecondary: "Apoiar Projeto"
    },
    history: {
      title: "Nossa Jornada",
      subtext: "De um projeto de fim de semana a um movimento global. Explore os marcos que moldaram o NexusMind.",
      events: [
        { year: "2021", title: "A Centelha", description: "Nascido em uma pequena garagem em Berlim, começou como um script para automatizar tarefas." },
        { year: "2022", title: "Lançamento Alpha", description: "Os primeiros 500 beta testers ajudaram a refinar o motor principal." },
        { year: "2023", title: "Globalização", description: "Adotado por mais de 20 agências criativas em todo o mundo." },
        { year: "2024", title: "Revolução de IA", description: "Processamento neural avançado para prever as necessidades do usuário." }
      ]
    },
    howItWorks: {
      title: "Lógica simples e poderosa",
      description: "NexusMind remove a complexidade da automação. Construímos um sistema que parece natural.",
      steps: [
        { title: "Conectar", desc: "Vincule seus apps favoritos com integrações de um clique." },
        { title: "Definir", desc: "Use nosso construtor visual para mapear seu fluxo ideal." },
        { title: "Otimizar", desc: "Nossa IA analisa gargalos e sugere melhorias em tempo real." }
      ]
    },
    features: {
      title: "Versatilidade e Precisão",
      filters: { all: "Tudo", useCase: "Caso de Uso", focusArea: "Área de Foco" },
      items: [
        { title: "Gestão de Projetos", desc: "Sincronize cronogramas entre diferentes ferramentas automaticamente." },
        { title: "Migração de Dados", desc: "Mova grandes volumes de dados sem perda de pacotes." },
        { title: "Automação E-commerce", desc: "Automatize atualizações de estoque e acompanhamento de clientes." },
        { title: "Performance Primeiro", desc: "Núcleo otimizado para respostas em milissegundos." },
        { title: "Privacidade", desc: "Criptografia E2E para todos os dados processados." },
        { title: "Arquitetura Escalável", desc: "Construído para lidar com milhões de requisições." }
      ]
    },
    donation: {
      title: "Abasteça a Inovação",
      description: "O NexusMind é um projeto focado na comunidade. Suas doações nos ajudam a manter a independência.",
      tiers: [
        { name: "Apoiador", amount: "5", btn: "Doar $5" },
        { name: "Entusiasta", amount: "25", btn: "Doar $25" },
        { name: "Visionário", amount: "100", btn: "Doar $100" }
      ],
      benefits: {
        supporter: ["Prioridade em funções", "Selo de apoiador", "Newsletter mensal"],
        enthusiast: ["Benefícios de Apoiador", "Acesso antecipado ao Beta", "Adesivos NexusMind"],
        visionary: ["Benefícios de Entusiasta", "Onboarding privado 1:1", "Integração customizada"]
      }
    },
    contact: {
      title: "Vamos conversar!",
      subtext: "Dúvidas sobre integrações ou preços? Fale conosco.",
      form: {
        name: "Nome Completo",
        email: "E-mail",
        message: "Mensagem",
        btn: "Enviar Mensagem",
        placeholderName: "João Silva",
        placeholderEmail: "joao@nexusmind.ai",
        placeholderMsg: "Como podemos ajudar?"
      },
      direct: "Contato Direto"
    }
  }
};
