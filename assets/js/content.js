/*
 * All site copy lives here, one object per language.
 * Static strings are bound through [data-i18n="key"] in index.html;
 * lists (experience, projects, education) are rendered by main.js.
 */
window.CONTENT = {
  en: {
    meta: {
      title: "Luiz Henrique Carvalho · Senior Software Engineer",
      description:
        "Senior Software Engineer. Backend, microservices, distributed systems, Kubernetes and DevOps.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      role: "Senior Software Engineer",
      tagline:
        "Backend, microservices and distributed systems. I like owning a service from the architecture diagram all the way to the Grafana dashboard.",
      ctaContact: "Get in touch",
      ctaProjects: "See projects",
      available: "Open to opportunities",
    },
    about: {
      title: "About me",
      p1: "I'm a software engineer with 10+ years building software, from public-sector systems to large-scale global platforms.",
      p2: "My focus is backend development, microservices, distributed systems and DevOps. I help shape architecture decisions, build CI/CD pipelines, run Kubernetes on bare metal and design asynchronous workflows. I regularly step in as Tech Lead, have served as Scrum Master for globally distributed teams, and work in English every day.",
      facts: [
        ["Role", "Senior Software Engineer"],
        ["Focus", "Backend · Distributed Systems · DevOps"],
        ["Languages", "Portuguese (native) · English (advanced)"],
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "CESAR",
          role: "Software Engineer",
          period: "Oct 2020 – Present",
          summary: "Microservices in Python and Node.js, CI/CD pipelines, bare-metal Kubernetes and asynchronous processing, with international teams.",
        },
        {
          company: "Pitang Consultoria e Sistemas",
          role: "Software Developer",
          period: "Jun 2019 – Sep 2020",
          summary: "Web systems, ETL and DevOps for public education services.",
        },
        {
          company: "Office of the Comptroller General of Pernambuco (SCGE-PE)",
          role: "Systems Development Support Coordinator",
          period: "2016 – 2019",
          summary: "Dashboards, automated ETL and tools for public transparency and ombudsman services.",
        },
        {
          company: "PERPART",
          role: "Software Developer · IT Support Intern",
          period: "2015 – 2016",
          summary: "Web development with PHP and JavaScript, and support for Linux and Windows Server environments.",
        },
      ],
    },
    projects: {
      title: "Open source projects",
      subtitle: "A selection from my GitHub.",
      viewAll: "View all repositories",
      code: "Code",
      items: {
        "desktop-agent": "MCP server that lets Claude Desktop act on Windows: Playwright for the browser, UI Automation for the desktop, with a kill switch and safety rules. Long-term goal: NVDA screen reader integration.",
        "avell-custom-control-center": "Open replacement for Avell Custom Control on Windows: software fan curves with safety fallbacks, 4-zone keyboard RGB, a system dashboard and a tray app.",
        "toys-rumble": "Work-in-progress matching decompilation of Toys Rumble, a 2009 WiiWare game: C and C++ source that rebuilds the original main.dol byte for byte.",
        "claude-skills": "Agent Skills for Claude: civil case analysis from audio, video, photos and PDFs, and an Evernote knowledge base.",
        "xiaomi-buds-app-mac": "macOS menu bar app (SwiftUI + IOBluetooth) for Redmi Buds: battery, noise control, equalizer and other earbud settings.",
        tcc: "Final paper: prediction algorithms applied to Pernambuco ombudsman data.",
      },
    },
    skills: {
      title: "Tech stack",
      groups: {
        languages: "Languages",
        backend: "Backend & Frameworks",
        devops: "Containers, Cloud & DevOps",
        observability: "Messaging & Observability",
        data: "Databases & Data",
        infra: "Infrastructure",
        practices: "Security & Practices",
      },
    },
    education: {
      title: "Education & certifications",
      items: [
        { title: "B.Sc. in Information Systems", org: "UFRPE" },
        { title: "Technical Degree in IT (Programming & Networking)", org: "Leiaut Carielo" },
        { title: "AI for Developers", org: "CESAR School" },
        { title: "Google Cloud Fundamentals", org: "Google Cloud" },
        { title: "Pentaho CE: Advanced Tools (PDI, CTools, PWS)", org: "Pentaho" },
      ],
    },
    contact: {
      title: "Let's talk",
      text: "I'm always happy to talk about backend architecture, Kubernetes, distributed systems or new opportunities.",
      email: "Email me",
      copy: "Copy email",
      copied: "Copied!",
    },
    footer: {
      built: "Built with plain HTML, CSS and JavaScript.",
    },
    ui: {
      toggleTheme: "Toggle theme",
      toggleLang: "Ver em português",
      menu: "Menu",
      skip: "Skip to content",
    },
  },

  pt: {
    meta: {
      title: "Luiz Henrique Carvalho · Engenheiro de Software Sênior",
      description:
        "Engenheiro de Software Sênior. Backend, microsserviços, sistemas distribuídos, Kubernetes e DevOps.",
    },
    nav: {
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      skills: "Stack",
      contact: "Contato",
    },
    hero: {
      greeting: "Olá, eu sou",
      role: "Engenheiro de Software Sênior",
      tagline:
        "Backend, microsserviços e sistemas distribuídos. Gosto de ser dono de um serviço do diagrama de arquitetura até o dashboard no Grafana.",
      ctaContact: "Fale comigo",
      ctaProjects: "Ver projetos",
      available: "Aberto a oportunidades",
    },
    about: {
      title: "Sobre mim",
      p1: "Sou engenheiro de software com mais de 10 anos de experiência, de sistemas públicos a plataformas globais de larga escala.",
      p2: "Meu foco é desenvolvimento backend, microsserviços, sistemas distribuídos e DevOps. Participo de decisões de arquitetura, construo pipelines de CI/CD, opero Kubernetes em bare metal e desenho fluxos assíncronos. Atuo com frequência como Tech Lead, já fui Scrum Master de times distribuídos globalmente e trabalho em inglês todos os dias.",
      facts: [
        ["Cargo", "Engenheiro de Software Sênior"],
        ["Foco", "Backend · Sistemas Distribuídos · DevOps"],
        ["Idiomas", "Português (nativo) · Inglês (avançado)"],
      ],
    },
    experience: {
      title: "Experiência",
      items: [
        {
          company: "CESAR",
          role: "Engenheiro de Software",
          period: "Out 2020 – Atual",
          summary: "Microsserviços em Python e Node.js, pipelines de CI/CD, Kubernetes bare metal e processamento assíncrono, com times internacionais.",
        },
        {
          company: "Pitang Consultoria e Sistemas",
          role: "Desenvolvedor de Software",
          period: "Jun 2019 – Set 2020",
          summary: "Sistemas web, ETL e DevOps para serviços públicos de educação.",
        },
        {
          company: "Secretaria da Controladoria-Geral do Estado de Pernambuco (SCGE-PE)",
          role: "Coordenador de Apoio ao Desenvolvimento de Sistemas",
          period: "2016 – 2019",
          summary: "Dashboards, ETL automatizado e ferramentas para transparência pública e ouvidoria.",
        },
        {
          company: "PERPART",
          role: "Desenvolvedor de Software · Estagiário de Suporte de TI",
          period: "2015 – 2016",
          summary: "Desenvolvimento web com PHP e JavaScript e suporte a ambientes Linux e Windows Server.",
        },
      ],
    },
    projects: {
      title: "Projetos open source",
      subtitle: "Uma seleção do meu GitHub.",
      viewAll: "Ver todos os repositórios",
      code: "Código",
      items: {
        "desktop-agent": "Servidor MCP que permite ao Claude Desktop agir no Windows: Playwright no navegador, UI Automation no desktop, com kill switch e regras de segurança. Objetivo: integração com o leitor de tela NVDA.",
        "avell-custom-control-center": "Substituto aberto do Avell Custom Control no Windows: curvas de ventoinha por software com proteções, RGB do teclado em 4 zonas, dashboard do sistema e app na bandeja.",
        "toys-rumble": "Decompilação em andamento do Toys Rumble, jogo de WiiWare de 2009: código C e C++ que, compilado, reproduz o main.dol original byte a byte.",
        "claude-skills": "Agent Skills para o Claude: análise de casos cíveis a partir de áudios, vídeos, fotos e PDFs, e base de conhecimento no Evernote.",
        "xiaomi-buds-app-mac": "App de barra de menus do macOS (SwiftUI + IOBluetooth) para os Redmi Buds: bateria, controle de ruído, equalizador e outros ajustes dos fones.",
        tcc: "TCC: algoritmos de predição aplicados aos dados da Ouvidoria de Pernambuco.",
      },
    },
    skills: {
      title: "Stack técnica",
      groups: {
        languages: "Linguagens",
        backend: "Backend & Frameworks",
        devops: "Containers, Cloud & DevOps",
        observability: "Mensageria & Observabilidade",
        data: "Bancos & Dados",
        infra: "Infraestrutura",
        practices: "Segurança & Práticas",
      },
    },
    education: {
      title: "Formação & certificações",
      items: [
        { title: "Bacharelado em Sistemas de Informação", org: "UFRPE" },
        { title: "Técnico em Informática (Programação e Redes)", org: "Leiaut Carielo" },
        { title: "IA para Desenvolvedores", org: "CESAR School" },
        { title: "Google Cloud Fundamentals", org: "Google Cloud" },
        { title: "Pentaho CE: Ferramentas Avançadas (PDI, CTools, PWS)", org: "Pentaho" },
      ],
    },
    contact: {
      title: "Vamos conversar",
      text: "Estou sempre aberto a conversar sobre arquitetura backend, Kubernetes, sistemas distribuídos ou novas oportunidades.",
      email: "Enviar email",
      copy: "Copiar email",
      copied: "Copiado!",
    },
    footer: {
      built: "Feito com HTML, CSS e JavaScript puros.",
    },
    ui: {
      toggleTheme: "Alternar tema",
      toggleLang: "View in English",
      menu: "Menu",
      skip: "Pular para o conteúdo",
    },
  },
};

/* Language-independent data */
window.SHARED = {
  name: "Luiz Henrique Carvalho",
  email: "luizhtcarvalho.dev@gmail.com",
  github: "https://github.com/luizchaos",
  linkedin: "https://www.linkedin.com/in/luiz-henrique-t-carvalho/",
  avatar: "https://avatars.githubusercontent.com/u/25927439?v=4",
  projects: [
    { repo: "desktop-agent", lang: "Python", tags: ["MCP", "Playwright", "pywinauto"], featured: true },
    { repo: "avell-custom-control-center", lang: "C#", tags: ["Windows", "Hardware", "WPF"] },
    { repo: "toys-rumble", lang: "C++", tags: ["C", "WiiWare", "Decompilation"] },
    { repo: "claude-skills", lang: "Python", tags: ["Claude", "Agent Skills"] },
    { repo: "xiaomi-buds-app-mac", lang: "Swift", tags: ["SwiftUI", "Bluetooth", "macOS"] },
    { repo: "tcc", lang: "Python", tags: ["Machine Learning", "Jupyter"] },
  ],
  skills: {
    languages: ["Python", "Java", "C#", "JavaScript", "TypeScript", "PHP", "Bash"],
    backend: ["Flask", "FastAPI", "Django", "Spring Boot", "Quarkus", "Node.js", "Express", "Angular", "GraphQL", "REST", "Microservices"],
    devops: ["Docker", "Kubernetes", "Jenkins", "Ansible", "Argo CD", "Nexus", "GitHub Actions", "Control-M", "TFS", "GCP"],
    observability: ["RabbitMQ", "Grafana", "Prometheus", "Graylog", "OpenSearch"],
    data: ["PostgreSQL", "MySQL", "SQL Server", "Pentaho PDI", "ETL", "scikit-learn", "Random Forest"],
    infra: ["Linux", "Windows Server", "KVM", "Proxmox", "Nginx", "Apache", "IIS", "Portainer"],
    practices: ["JWT", "RBAC", "API Keys", "Code Review", "Unit & Smoke Tests", "Scrum", "ServiceNow"],
  },
};
