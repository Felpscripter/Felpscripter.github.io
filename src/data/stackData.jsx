import React from 'react';

const ico = {
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round',
};

export const TABS = {
  en: [
    { filter: 'all', id: 'filter-all', label: 'All', count: 11 },
    { filter: 'testing', id: 'filter-testing', label: 'Testing & Automation', count: 5 },
    { filter: 'data', id: 'filter-data', label: 'API & Data', count: 3 },
    { filter: 'workflow', id: 'filter-workflow', label: 'Process & Workflow', count: 3 },
  ],
  pt: [
    { filter: 'all', id: 'filter-all', label: 'Todas', count: 11 },
    { filter: 'testing', id: 'filter-testing', label: 'Testes e Automação', count: 5 },
    { filter: 'data', id: 'filter-data', label: 'API e Dados', count: 3 },
    { filter: 'workflow', id: 'filter-workflow', label: 'Processo e Workflow', count: 3 },
  ],
};

const ICONS = {
  planning: <svg {...ico}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg>,
  playwright: <svg {...ico}><path d="M8 3 4 7l4 4M16 3l4 4-4 4M14 14l-4 7" /></svg>,
  typescript: <svg {...ico}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M8 15h8" /></svg>,
  devices: <svg {...ico}><rect x="2.5" y="5" width="13" height="10" rx="1.5" /><path d="M6 19h6" /><rect x="17" y="8" width="4.5" height="11" rx="1.2" /></svg>,
  devtools: <svg {...ico}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>,
  postman: <svg {...ico}><path d="M22 2 11 13" /><path d="m22 2-7 20-4-9-9-4 20-7Z" /></svg>,
  database: <svg {...ico}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>,
  mongo: <svg {...ico}><path d="M12 3c3 3.5 5 7 5 10.5A5 5 0 0 1 7 13.5C7 10 9 6.5 12 3Z" /><path d="M12 21v-8" /></svg>,
  git: <svg {...ico}><circle cx="6" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="9" r="2.2" /><path d="M6 8.2v7.6M18 11.2c0 4-6 2.5-12 5" /></svg>,
  docker: <svg {...ico}><path d="M3 13h18c0 4-3 7-8 7s-8-3-10-7Z" /><path d="M6 10h3v3H6zM9 10h3v3H9zM12 10h3v3h-3zM9 7h3v3H9z" /></svg>,
  jira: <svg {...ico}><rect x="3" y="3" width="7" height="18" rx="1.5" /><rect x="14" y="3" width="7" height="11" rx="1.5" /></svg>,
};

export const TOOLS = {
  en: [
    {
      cat: 'testing', tag: 'Planning', title: 'Test Planning & Execution', icon: ICONS.planning,
      desc: 'Functional, regression, exploratory, integration, smoke and acceptance testing.',
    },
    {
      cat: 'testing', tag: 'Automation', title: 'Playwright', icon: ICONS.playwright,
      desc: 'End-to-end automation in real browsers with resilient selectors.',
    },
    {
      cat: 'testing', tag: 'Languages', title: 'JavaScript · TypeScript', icon: ICONS.typescript,
      desc: 'Test automation with JavaScript, TypeScript and Playwright.',
    },
    {
      cat: 'testing', tag: 'Web & Mobile', title: 'Web & Mobile Testing', icon: ICONS.devices,
      desc: 'Functional flows, network traffic and application logs across web and mobile.',
    },
    {
      cat: 'testing', tag: 'Web', title: 'Chrome DevTools', icon: ICONS.devtools,
      desc: 'Network, console, DOM and performance to find the root cause of bugs.',
    },
    {
      cat: 'data', tag: 'API', title: 'Postman', icon: ICONS.postman,
      desc: 'Collections, environments, authentication, response validation and negative scenarios.',
    },
    {
      cat: 'data', tag: 'Database', title: 'SQL · MySQL', icon: ICONS.database,
      desc: 'Business-rule and data-consistency validation with SQL and MySQL.',
    },
    {
      cat: 'data', tag: 'Database', title: 'MongoDB', icon: ICONS.mongo,
      desc: 'Database testing and data-consistency validation with MongoDB.',
    },
    {
      cat: 'workflow', tag: 'Version Control', title: 'Git · GitHub', icon: ICONS.git,
      desc: 'Branches, pull requests and code review with a traceable history.',
    },
    {
      cat: 'workflow', tag: 'Containers', title: 'Docker', icon: ICONS.docker,
      desc: 'Isolated, reproducible environments for testing and development.',
    },
    {
      cat: 'workflow', tag: 'Process', title: 'Jira · Scrum/Kanban', icon: ICONS.jira,
      desc: 'Story points, requirements analysis, acceptance criteria and sprint work in Jira.',
    },
  ],
  pt: [
    {
      cat: 'testing', tag: 'Planejamento', title: 'Planejamento e Execução de Testes', icon: ICONS.planning,
      desc: 'Testes funcionais, de regressão, exploratórios, de integração, smoke e de aceite.',
    },
    {
      cat: 'testing', tag: 'Automação', title: 'Playwright', icon: ICONS.playwright,
      desc: 'Automação end-to-end em navegadores reais com seletores resilientes.',
    },
    {
      cat: 'testing', tag: 'Linguagens', title: 'JavaScript · TypeScript', icon: ICONS.typescript,
      desc: 'Automação de testes com JavaScript, TypeScript e Playwright.',
    },
    {
      cat: 'testing', tag: 'Web e Mobile', title: 'Testes Web e Mobile', icon: ICONS.devices,
      desc: 'Fluxos funcionais, tráfego de rede e logs da aplicação em web e mobile.',
    },
    {
      cat: 'testing', tag: 'Web', title: 'Chrome DevTools', icon: ICONS.devtools,
      desc: 'Network, console, DOM e performance para encontrar a causa raiz de bugs.',
    },
    {
      cat: 'data', tag: 'API', title: 'Postman', icon: ICONS.postman,
      desc: 'Coleções, ambientes, autenticação, validação de respostas e cenários negativos.',
    },
    {
      cat: 'data', tag: 'Banco de Dados', title: 'SQL · MySQL', icon: ICONS.database,
      desc: 'Validação de regras de negócio e consistência de dados com SQL e MySQL.',
    },
    {
      cat: 'data', tag: 'Banco de Dados', title: 'MongoDB', icon: ICONS.mongo,
      desc: 'Testes de banco de dados e validação de consistência de dados com MongoDB.',
    },
    {
      cat: 'workflow', tag: 'Controle de Versão', title: 'Git · GitHub', icon: ICONS.git,
      desc: 'Branches, pull requests e code review com histórico rastreável.',
    },
    {
      cat: 'workflow', tag: 'Containers', title: 'Docker', icon: ICONS.docker,
      desc: 'Ambientes isolados e reprodutíveis para testes e desenvolvimento.',
    },
    {
      cat: 'workflow', tag: 'Processo', title: 'Jira · Scrum/Kanban', icon: ICONS.jira,
      desc: 'Story points, análise de requisitos, critérios de aceite e trabalho em sprints no Jira.',
    },
  ],
};
