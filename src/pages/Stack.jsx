import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import { TABS, TOOLS } from '../data/stackData.jsx';
import { useLanguage } from '../i18n.jsx';

const spotlight = (e) => {
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', e.clientX - r.left + 'px');
  card.style.setProperty('--my', e.clientY - r.top + 'px');
};

const COPY = {
  en: {
    metaTitle: 'Stack | Luiz Felipe Ribeiro – QA Engineer',
    metaDescription:
      'QA stack of Luiz Felipe Ribeiro: test planning and execution, JavaScript, TypeScript, Playwright, Postman, SQL/MySQL, MongoDB, Chrome DevTools, Git, GitHub, Docker and Jira.',
    ogTitle: 'Stack | Luiz Felipe Ribeiro',
    titleA: 'Skills and tools.',
    titleB: 'Each one covers a layer of quality.',
    filterLabel: 'Filter by category',
    openSource: 'Open source',
    viewGithub: 'View on GitHub',
    githubText: 'Projects and repositories.',
  },
  pt: {
    metaTitle: 'Stack | Luiz Felipe Ribeiro – Engenheiro de QA',
    metaDescription:
      'Stack de QA de Luiz Felipe Ribeiro: planejamento e execução de testes, JavaScript, TypeScript, Playwright, Postman, SQL/MySQL, MongoDB, Chrome DevTools, Git, GitHub, Docker e Jira.',
    ogTitle: 'Stack | Luiz Felipe Ribeiro',
    titleA: 'Habilidades e ferramentas.',
    titleB: 'Cada uma cobre uma camada de qualidade.',
    filterLabel: 'Filtrar por categoria',
    openSource: 'Código aberto',
    viewGithub: 'Ver no GitHub',
    githubText: 'Projetos e repositórios.',
  },
};

export default function Stack() {
  const { language } = useLanguage();
  const copy = COPY[language];

  usePageMeta({
    page: 'stack',
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogTitle: copy.ogTitle,
  });

  const [filter, setFilter] = useState('all');
  const cardClass = (cat, extra = '') =>
    'card' + extra + (filter !== 'all' && cat !== filter ? ' hide' : '');

  return (
    <section className="section page" id="stack">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow mono">Stack</span>
          <h1>{copy.titleA}<br /><span className="fade">{copy.titleB}</span></h1>
        </div>

        <div className="tabs reveal" role="tablist" aria-label={copy.filterLabel}>
          {TABS[language].map((tab) => (
            <button
              key={tab.filter}
              className={'tab' + (filter === tab.filter ? ' is-active' : '')}
              data-filter={tab.filter}
              role="tab"
              aria-selected={filter === tab.filter}
              id={tab.id}
              onClick={() => setFilter(tab.filter)}
            >
              {tab.label} <sup>{tab.count}</sup>
            </button>
          ))}
        </div>

        <div className="stack-grid reveal" id="stack-grid">
          {TOOLS[language].map((tool) => (
            <article className={cardClass(tool.cat)} data-cat={tool.cat} key={tool.title} onPointerMove={spotlight}>
              <div className="card-top">
                <span className="cell-ico">{tool.icon}</span>
                <span className="tag mono">{tool.tag}</span>
              </div>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </article>
          ))}

          <a
            className={cardClass('all-only', ' card-link')}
            data-cat="all-only"
            href="https://github.com/Felpscripter"
            target="_blank"
            rel="noopener noreferrer"
            id="stack-github"
            onPointerMove={spotlight}
          >
            <span className="mono tag">{copy.openSource}</span>
            <h3>{copy.viewGithub} <span className="arrow">→</span></h3>
            <p>{copy.githubText}</p>
          </a>
        </div>
      </div>
    </section>
  );
}
