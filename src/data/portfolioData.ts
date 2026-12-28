export type ProjectCategory =
  | "Em produção"
  | "Desktop & Mobile"
  | "Open Source"
  | "Em andamento"
  | "Hackathon & Estudo";

export interface CaseStudy {
  problem: string;
  myRole: string;
  aiRole: string;
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  status: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
  privateRepo?: boolean;
  showcase?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface Capability {
  title: string;
  description: string;
  icon: "server" | "sparkles" | "cloud";
}

export interface WorkflowStep {
  step: string;
  title: string;
  tool: string;
  detail: string;
}

export interface AIStackGroup {
  group: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    greeting: "Olá, eu sou",
    name: "Alexander Ricardo Nunes",
    shortName: "Alexander Nunes",
    role: "Desenvolvedor Java e Spring Boot",
    heroSummary:
      "Coloco sistemas em produção com agentes de IA, Docker e Linux.",
    productionHeadline: "EM PRODUÇÃO",
    productionText:
      "Construo e mantenho sistemas rodando no dia a dia com apoio de agentes de IA. Hoje mantenho no ar o Confeita (confeita.online), o site e o painel interno da INFLINT (inflint.com.br) e o Nexo em servidor Debian próprio. Cuido da definição do produto, dos testes, do banco de dados, dos containers e do deploy.",
    about: [
      "Minha formação técnica é em Java com Spring Boot pelo programa Oracle Next Education (ONE) com a Alura, somada à certificação Oracle Cloud Infrastructure Foundations Associate. É nessa base que concentro meu estudo contínuo de backend, APIs REST e bancos relacionais.",
      "Gosto de levar um problema real até a produção. Defino o escopo e as regras de negócio, testo cada entrega em um servidor pessoal antes de subir, configuro Docker, Nginx, Cloudflare e banco de dados, e acompanho o sistema rodando.",
    ],
    capabilities: [
      {
        title: "Java e Spring Boot",
        description:
          "Minha base de formação. Trabalho com orientação a objetos, APIs REST, persistência com JPA e PostgreSQL, e organização de código em camadas.",
        icon: "server",
      },
      {
        title: "Fluxo com agentes de IA",
        description:
          "Uso agentes de IA e meu próprio orquestrador (PadDock) para tirar sistemas completos do papel, cuidando do produto, da validação e da documentação.",
        icon: "sparkles",
      },
      {
        title: "Infraestrutura e deploy",
        description:
          "Operação em Linux (Debian), Docker Compose, Nginx, Oracle Cloud, Cloudflare Workers e automação de pipelines no GitHub Actions.",
        icon: "cloud",
      },
    ] as Capability[],
    certifications: [
      "Oracle Cloud Infrastructure (OCI) Foundations Associate",
    ],
    awards: [
      "2º Lugar no Hackathon ONE G9 Brasil (FinGuardian AI)",
    ],
  },
  social: {
    github: "https://github.com/alexxnunes",
    linkedin: "https://www.linkedin.com/in/alexander-ricardo-nunes/",
    email: "alexxnunes@gmail.com",
  },
  aiWorkflow: {
    intro: [
      "Desenvolvo com agentes de IA no dia a dia. Trabalho com Claude Code, Codex, GitHub Copilot, OpenCode e Antigravity, coordenados pelo PadDock, meu próprio orquestrador, além de harnesses como Hermes e OpenClaw. Uso modelos das famílias Claude, GPT, Gemini, NVIDIA Nemotron, Qwen, Kimi, GLM, DeepSeek, MiniMax, Llama, MiMo e Big Pickle, inclusive via gateways.",
      "Fora do código, o OpenBot cuida de automações: publica vídeos motivacionais em canais de YouTube, Instagram e TikTok e me ajuda no marketing e na prospecção do Confeita. As aplicações passam primeiro por um servidor pessoal de desenvolvimento e testes antes de ir para produção.",
    ],
    steps: [
      {
        step: "01",
        title: "Ideia e escopo",
        tool: "Project Nexus",
        detail:
          "Skill própria para estruturar o plano, registrar decisões e levantar riscos antes de escrever código.",
      },
      {
        step: "02",
        title: "Execução com agentes",
        tool: "PadDock",
        detail:
          "Terminal desktop próprio que orquestra vários agentes em paralelo com isolamento por Git worktrees.",
      },
      {
        step: "03",
        title: "Verificação",
        tool: "Harness e testes",
        detail:
          "Checagem de compilação, testes automatizados, revisão do diff e validação das regras de negócio.",
      },
      {
        step: "04",
        title: "Servidor de testes",
        tool: "Debian + Tailscale",
        detail:
          "Ambiente pessoal para rodar e testar as aplicações com segurança e reduzir bugs antes de publicar.",
      },
      {
        step: "05",
        title: "Deploy e operação",
        tool: "Docker, Nginx e Cloud",
        detail:
          "Publicação em Oracle Cloud, Cloudflare e serviços systemd (como o nexo.service), com backups e monitoramento.",
      },
    ] as WorkflowStep[],
    stack: [
      {
        group: "Agentes de código",
        items: [
          "PadDock",
          "Claude Code",
          "Codex",
          "GitHub Copilot",
          "OpenCode",
          "Antigravity",
        ],
      },
      {
        group: "Modelos de IA",
        items: [
          "Claude",
          "GPT",
          "Gemini",
          "NVIDIA Nemotron",
          "Qwen",
          "Kimi",
          "GLM",
          "DeepSeek",
          "MiniMax",
          "Llama",
          "MiMo",
          "Big Pickle",
        ],
      },
      {
        group: "Orquestração e harness",
        items: [
          "PadDock (próprio)",
          "Hermes",
          "OpenClaw",
          "MCP (paddock-mcp)",
          "Project Nexus (skill própria)",
          "Gateways de modelos",
        ],
      },
      {
        group: "Automações (OpenBot)",
        items: [
          "Canais de YouTube, Instagram e TikTok",
          "Marketing e prospecção do Confeita",
        ],
      },
      {
        group: "Servidor pessoal",
        items: [
          "Ambiente de dev e testes",
          "Debian + Tailscale",
          "Docker",
          "systemd",
        ],
      },
    ] as AIStackGroup[],
  },
  skills: [
    {
      category: "Base de formação",
      items: [
        "Java",
        "Spring Boot",
        "Spring",
        "Maven",
        "PostgreSQL",
        "JavaScript",
        "HTML",
        "CSS",
      ],
    },
    {
      category: "Infraestrutura e operação",
      items: [
        "Docker",
        "Linux",
        "Nginx",
        "Oracle Cloud",
        "Cloudflare",
        "Git",
        "GitHub",
        "GitHub Actions",
      ],
    },
    {
      category: "Ferramentas",
      items: ["IntelliJ IDEA", "VS Code", "Postman", "Figma"],
    },
  ],
  timeline: [
    {
      year: "2026",
      title: "Sistemas em produção, orquestração e automações",
      description:
        "Coloquei no ar o Confeita (confeita.online), o site da INFLINT (inflint.com.br), o INFLINT Core e o Nexo rodando como nexo.service em Debian. Também criei o PadDock, o OpenBot, o ContaHora, o Open Ultra, o Project Nexus e o RadioViva.",
    },
    {
      year: "2026",
      title: "2º Lugar no Hackathon ONE G9 Brasil",
      description:
        "Participei da construção do FinGuardian AI (Java 21, Spring Boot 3, PostgreSQL, React, Docker e Oracle Cloud), atuando na infraestrutura, arquitetura e deploy na Oracle Cloud. Nossa equipe ficou em 2º lugar entre 9 times.",
    },
    {
      year: "2025 a 2026",
      title: "Oracle Next Education (ONE) + Alura",
      description:
        "Formação em Java e Spring Boot com projetos práticos de APIs REST, bancos relacionais e Git, acompanhada da certificação OCI Foundations Associate.",
    },
  ],
  projects: [
    {
      id: "confeita",
      title: "Confeita",
      subtitle: "SaaS multi-tenant para gestão de confeitarias",
      description:
        "Sistema em produção para a rotina de confeitarias. Controla pedidos, orçamentos em PDF, fichas técnicas e precificação, fila de produção (Pick List), estoque por lote e validade (FIFO), entregas, financeiro, WhatsApp, cobrança recorrente e aceites LGPD.",
      stack: [
        "Java 21",
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Docker",
        "Nginx",
        "Cloudflare",
      ],
      category: "Em produção",
      status: "Em produção",
      featured: true,
      caseStudy: {
        problem:
          "Confeitarias pequenas costumam controlar pedidos, receitas, estoque e financeiro em planilhas soltas e mensagens de WhatsApp.",
        myRole:
          "Defini módulos e regras de negócio, validei o cálculo de precificação e estoque FIFO, configurei Docker, Nginx, Cloudflare Workers, banco PostgreSQL e o deploy em produção.",
        aiRole:
          "Apoio de agentes de IA na implementação do backend Java/Spring Boot, do painel em React, do checkout recorrente e da trilha jurídica LGPD.",
        outcome:
          "Lançado em 2026, em produção há 2 meses em confeita.online e em fase de aquisição dos primeiros clientes.",
      },
      privateRepo: true,
      showcase: true,
      repoUrl: "https://github.com/alexxnunes/confeita-showcase",
      liveUrl: "https://confeita.online",
      liveLabel: "confeita.online",
    },
    {
      id: "inflint-core",
      title: "INFLINT Core",
      subtitle: "Painel central multi-projeto da INFLINT",
      description:
        "Sistema multi-projeto em produção para gerenciar projetos, usuários, finanças, deploys, monitoramento, domínios e backups, com 4 workers em segundo plano, 2FA TOTP, AES-256-GCM, bloqueio anti-SSRF, RBAC e integração via agente Linux e Docker.",
      stack: [
        "Go",
        "Chi",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Docker",
        "Nginx",
        "OCI",
      ],
      category: "Em produção",
      status: "Em produção",
      featured: true,
      caseStudy: {
        problem:
          "Gerenciar vários projetos, domínios, deploys, backups, cobranças e acessos de equipe em ferramentas separadas gerava retrabalho e risco operacional.",
        myRole:
          "Defini a estrutura de permissões (RBAC), os requisitos de segurança (2FA, criptografia, auditoria e anti-SSRF), a arquitetura de containers e a operação na Oracle Cloud.",
        aiRole:
          "Agentes de IA aceleraram a escrita do backend em Go com 4 workers concorrentes, o frontend em React/TypeScript e o agente de telemetria Linux/Docker.",
        outcome:
          "Em produção na Oracle Cloud atendendo os projetos da INFLINT, integrado ao checkout e webhooks do Confeita.",
      },
      privateRepo: true,
    },
    {
      id: "nexo",
      title: "Nexo (LifeOS)",
      subtitle: "Sistema pessoal multiplataforma rodando em Debian",
      description:
        "Aplicação web, desktop e Android que roda como nexo.service em servidor Debian pessoal via Tailscale. Organiza agenda, tarefas em Kanban, projetos, hábitos, e-mails, finanças com simulador de compras, saúde sincronizada com o Open Ultra e agente de IA integrado.",
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Hono",
        "SQLite",
        "Rust",
        "Android",
      ],
      category: "Em produção",
      status: "Em produção",
      featured: true,
      caseStudy: {
        problem:
          "Manter rotina pessoal, finanças, agenda, tarefas, projetos e dados de saúde integrados sem depender de vários serviços pagos ou nuvem de terceiros.",
        myRole:
          "Projetei os módulos, o fluxo de uso diário, a rede privada via Tailscale, o serviço systemd (nexo.service) e os testes no servidor pessoal Debian.",
        aiRole:
          "Construção assistida por agentes de IA no servidor Node.js/Hono com SQLite, na interface React e nos empacotamentos desktop (Rust) e Android.",
        outcome:
          "Em uso diário no servidor Debian pessoal, integrado aos dados do smartwatch via Open Ultra.",
      },
      privateRepo: true,
    },
    {
      id: "inflint",
      title: "INFLINT",
      subtitle: "Site institucional na borda",
      description:
        "Site da INFLINT com foco em sistemas sob medida, produtos próprios, automação com IA e nuvem. Publicado em Cloudflare Workers com assets estáticos, fontes locais, SEO configurado e cabeçalhos de segurança HTTP (CSP, HSTS, COOP e CORP).",
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare"],
      category: "Em produção",
      status: "Em produção",
      privateRepo: true,
      liveUrl: "https://inflint.com.br",
      liveLabel: "inflint.com.br",
    },
    {
      id: "paddock",
      title: "PadDock",
      subtitle: "Terminal desktop para orquestração de agentes de IA",
      description:
        "Aplicativo desktop em Tauri 2 (Rust) e Svelte 5 para rodar vários agentes de código em paralelo (Claude Code, ChatGPT, Agy, OpenCode e Bash) usando xterm.js e portable-pty. Tem squads em grafo DAG, isolamento com Git worktrees, memória de workspace, servidor MCP e cofre nativo de chaves.",
      stack: ["Rust", "Tauri 2", "Svelte 5", "xterm.js", "portable-pty", "Linux"],
      category: "Desktop & Mobile",
      status: "Desktop",
      privateRepo: true,
    },
    {
      id: "contahora",
      title: "ContaHora",
      subtitle: "App Android offline de ponto para CLT",
      description:
        "Aplicativo Android sem permissão de internet, sem servidor e sem telemetria. Permite bater ponto, montar escalas (12x36, 6x1, 5x2 e personalizadas) e conferir horas extras, adicional noturno (52m30s e Súmula 60 do TST) e holerite com cálculo em BigDecimal e backup JSON.",
      stack: ["Kotlin", "Jetpack Compose", "Room", "DataStore", "Android"],
      category: "Desktop & Mobile",
      status: "Offline-first",
      privateRepo: true,
    },
    {
      id: "openultra",
      title: "Open Ultra",
      subtitle: "App companion open-source em Flutter e Kotlin para smartwatches BLE",
      description:
        "App open-source (local-first, sem anúncios e sem nuvem proprietária) para smartwatches Ultra5 e Ultra5 Pro via protocolo BLE (BC). Feito a partir de engenharia reversa validada em capturas reais, lê dados locais de saúde (passos, BPM, SpO2, pressão e sono), espelha notificações Android em tempo real, usa clima do Open-Meteo, envia mostradores customizados (BCSDIAL) e exporta dados via Webhook HTTP/JSON para servidores próprios, Home Assistant ou n8n.",
      stack: ["Flutter", "Dart", "Kotlin", "BLE", "Python", "Android"],
      category: "Open Source",
      status: "Open Source",
      repoUrl: "https://github.com/alexxnunes/openultra",
    },
    {
      id: "project-nexus",
      title: "Project Nexus",
      subtitle: "Agent Skill open-source de continuidade técnica",
      description:
        "Skill em licença MIT criada para manter continuidade técnica em projetos com agentes de IA. Estrutura o planejamento, registra decisões e riscos, classifica mudanças por nível de aprovação (0 a 2) e padroniza handoffs entre sessões.",
      stack: ["Agent Skills", "Markdown", "Documentação", "MIT"],
      category: "Open Source",
      status: "Open Source",
      repoUrl: "https://github.com/alexxnunes/Project-Nexus",
    },
    {
      id: "radioviva",
      title: "RadioViva",
      subtitle: "Applet de rádios brasileiras para Linux Mint",
      description:
        "Applet leve (menos de 20 MB de RAM) para o painel do Cinnamon com mais de 1.300 rádios brasileiras validadas. Inclui player no painel, busca em GTK3, ajuste de volume pelo scroll e reprodução com MPV via socket Unix assíncrono.",
      stack: ["JavaScript", "Python", "GTK3", "MPV", "Linux"],
      category: "Open Source",
      status: "Open Source",
      repoUrl: "https://github.com/alexxnunes/RadioViva",
    },
    {
      id: "leoa-conecta",
      title: "Leoa Conecta",
      subtitle: "Sistema web integrado ao INFLINT Core",
      description:
        "Aplicação web estruturada em Go, React, TypeScript e PostgreSQL para operar integrada ao INFLINT Core em Oracle Cloud.",
      stack: ["Go", "React", "TypeScript", "PostgreSQL", "Docker", "OCI"],
      category: "Em andamento",
      status: "Em andamento",
      privateRepo: true,
    },
    {
      id: "fin-guardian",
      title: "FinGuardian AI",
      subtitle: "2º lugar no Hackathon ONE G9 Brasil",
      description:
        "Sistema financeiro com IA para detectar fraudes, analisar gastos e acompanhar inadimplência. Atuei na infraestrutura, na arquitetura e no deploy em Oracle Cloud. Nossa equipe ficou em 2º lugar entre 9 times.",
      stack: ["Java 21", "Spring Boot 3", "PostgreSQL", "Docker", "React", "OCI"],
      category: "Hackathon & Estudo",
      status: "2º lugar",
      repoUrl: "https://github.com/No-Country-simulation/S01-BR-G9-TEAM-08",
    },
    {
      id: "forumhub",
      title: "ForumHub",
      subtitle: "API REST em Spring Boot",
      description:
        "API REST feita durante a formação Java, com autenticação, banco relacional em PostgreSQL, regras de negócio e organização em camadas.",
      stack: ["Java 17", "Spring Boot", "PostgreSQL", "Maven"],
      category: "Hackathon & Estudo",
      status: "Estudo",
      repoUrl: "https://github.com/alexxnunes/ForumHub",
    },
  ] as Project[],
};
