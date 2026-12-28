<div align="center">

# Alexander Ricardo Nunes — Portfólio

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

[![Deploy](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://alexxnunes.github.io/alexandernunes-dev/)

</div>

---

## Preview

![Preview do portfólio](https://alexxnunes.github.io/alexandernunes-dev/og-image.svg)

**[Ver portfólio ao vivo](https://alexxnunes.github.io/alexandernunes-dev/)**

---

## Sobre

Portfólio pessoal de Alexander Ricardo Nunes. Reúne a apresentação em split diagonal, sistemas em produção, seção sobre o fluxo de desenvolvimento com agentes de IA (PadDock, Project Nexus, OpenBot e servidor pessoal), habilidades, estudos de caso de projetos, trajetória e contato.

---

## Stack do Projeto

| Camada | Tecnologia |
|--------|-----------|
| Framework | React 19 |
| Linguagem | TypeScript 6 |
| Bundler | Vite 8 |
| CSS | Tailwind CSS 4 (plugin Vite) |
| Ícones | lucide-react, react-icons |
| Utilitários | clsx + tailwind-merge |
| Linter | oxlint |
| CI/CD | GitHub Actions -> GitHub Pages |

---

## Como rodar localmente

```bash
git clone https://github.com/alexxnunes/alexandernunes-dev.git
cd alexandernunes-dev
npm install
npm run dev
```

Disponível em `http://localhost:5173/alexandernunes-dev/`.

---

## Comandos disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção (`tsc -b && vite build`) |
| `npm run preview` | Pré-visualização local do build |
| `npm run lint` | Lint com oxlint |

---

## Estrutura do Projeto

```
alexandernunes-dev/
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── alex-studio.jpg
│   │   └── alex-studio-v2.jpg
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductionBanner.tsx
│   │   ├── About.tsx
│   │   ├── AIWorkflow.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Timeline.tsx
│   │   ├── Contact.tsx
│   │   ├── Reveal.tsx
│   │   └── icons.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── lib/
│   │   ├── cn.ts
│   │   └── techIcons.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/
│   └── deploy.yml
├── index.html
├── vite.config.ts
└── package.json
```

---

## Deploy

O deploy é automático via GitHub Actions a cada push na branch `main`:

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. Publicação no GitHub Pages
