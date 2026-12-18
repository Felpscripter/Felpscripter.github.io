import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import ParticleCanvas from '../components/ParticleCanvas.jsx';
import { BranchIcon, GearIcon, GitHubIcon, LinkedInIcon, MailIcon, TargetIcon, TriangleIcon, ZoomIcon } from '../components/Icons.jsx';
import { useLanguage } from '../i18n.jsx';

import Typed from '../components/home/Typed.jsx';
import Terminal from '../components/home/Terminal.jsx';
import BackgroundMoon from '../components/home/BackgroundMoon.jsx';
import { CODE_LINES, TOOLS } from '../data/homeData.jsx';

const COPY = {
  en: {
    metaTitle: 'Luiz Felipe Ribeiro | QA Engineer',
    metaDescription:
      'Portfolio of Luiz Felipe Ribeiro, QA Engineer working with web, mobile and API testing: test planning and execution, Postman, SQL/MySQL, MongoDB, Docker, Git, GitHub, Jira and test automation with JavaScript, TypeScript and Playwright.',
    heroTitleA: 'Quality in every feature.',
    heroTitleB: 'Confidence in every release.',
    role: 'QA Engineer — Web, Mobile and API Testing.',
    heroSub: 'QA engineer with over two years of experience, working with the development team from the early discussion of each feature through to production releases.',
    heroMeta: 'Sergipe, Brazil · Remote (GMT-3) · English and Portuguese',
    viewStack: 'View my stack',
    getInTouch: 'Get in touch',
    ready: 'Ready',
    codeLabel: 'Example automated test with TypeScript and Playwright',
    buildLogs: 'Test logs',
    tools: 'Skills and tools',
    aboutEyebrow: 'About',
    aboutTitleA: 'Quality is not a step.',
    aboutTitleB: 'It is a mindset.',
    about: [
      <>I am <strong>Luiz Felipe Ribeiro</strong>, a QA engineer with over two years of experience in web, mobile and API testing.</>,
      <>I work with the development team from the early discussion of each feature through to production releases, covering test planning and execution, requirements analysis and acceptance criteria.</>,
      <>My approach is risk-based: I prioritize the scenarios with the greatest impact on users and investigate failures until I understand their cause, so the team can release with confidence.</>,
    ],
    cards: [
      { title: 'Think in risks', text: 'I focus first on the scenarios that can have the greatest impact on users.' },
      { title: 'Automate what matters', text: 'I use automation where it saves time and gives the team more confidence.' },
      { title: 'Investigate deeply', text: 'I do not stop at "it failed" — I work to understand why it failed.' },
    ],
    contactTitleA: 'Shall we build more',
    contactTitleB: 'reliable software?',
    contactText: 'Find me on GitHub and LinkedIn, or send me an email.',
  },
  pt: {
    metaTitle: 'Luiz Felipe Ribeiro | Engenheiro de QA',
    metaDescription:
      'Portfólio de Luiz Felipe Ribeiro, engenheiro de QA que trabalha com testes web, mobile e de API: planejamento e execução de testes, Postman, SQL/MySQL, MongoDB, Docker, Git, GitHub, Jira e automação de testes com JavaScript, TypeScript e Playwright.',
    heroTitleA: 'Qualidade em cada funcionalidade.',
    heroTitleB: 'Confiança em cada entrega.',
    role: 'Engenheiro de QA — Testes Web, Mobile e de API.',
    heroSub: 'Engenheiro de QA com mais de dois anos de experiência, trabalhando com o time de desenvolvimento desde a discussão inicial de cada funcionalidade até as entregas em produção.',
    heroMeta: 'Sergipe, Brasil · Remoto (GMT-3) · Inglês e português',
    viewStack: 'Ver minha stack',
    getInTouch: 'Entrar em contato',
    ready: 'Pronto',
    codeLabel: 'Exemplo de teste automatizado com TypeScript e Playwright',
    buildLogs: 'Logs de teste',
    tools: 'Habilidades e ferramentas',
    aboutEyebrow: 'Sobre',
    aboutTitleA: 'Qualidade não é uma etapa.',
    aboutTitleB: 'É uma mentalidade.',
    about: [
      <>Me chamo <strong>Luiz Felipe Ribeiro</strong>, sou engenheiro de QA com mais de dois anos de experiência em testes web, mobile e de API.</>,
      <>Trabalho com o time de desenvolvimento desde a discussão inicial de cada funcionalidade até as entregas em produção, cobrindo planejamento e execução de testes, análise de requisitos e critérios de aceite.</>,
      <>Minha abordagem é baseada em riscos: priorizo os cenários com maior impacto para os usuários e investigo as falhas até entender a causa, para o time entregar com confiança.</>,
    ],
    cards: [
      { title: 'Pensar em riscos', text: 'Eu foco primeiro nos cenários que podem ter o maior impacto para os usuários.' },
      { title: 'Automatizar o que importa', text: 'Uso a automação onde ela economiza tempo e dá mais confiança para a equipe.' },
      { title: 'Investigar profundamente', text: 'Eu não paro no "falhou" — eu tento entender por que falhou.' },
    ],
    contactTitleA: 'Vamos construir um software',
    contactTitleB: 'mais confiável?',
    contactText: 'Me encontre no GitHub e no LinkedIn, ou me mande um e-mail.',
  },
};

const CARD_ICONS = [<TargetIcon key="target" />, <GearIcon key="gear" />, <ZoomIcon key="zoom" />];

export default function Home() {
  const { language } = useLanguage();
  const copy = COPY[language];
  const codeLines = CODE_LINES[language];

  usePageMeta({
    page: 'home',
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogTitle: copy.metaTitle,
  });

  return (
    <>
      <section className="hero" id="inicio">
        <div className="container hero-in">
          <h1 className="reveal">{copy.heroTitleA}<br /><span className="fade">{copy.heroTitleB}</span></h1>

          <div className="profile-pic-container reveal" style={{ '--d': '0.1s' }}>
            <img src="/profile.jpg" alt="Luiz Felipe Ribeiro" className="profile-pic" />
          </div>

          <p className="hero-sub reveal">
            <strong>Luiz Felipe Ribeiro</strong> · {copy.role}<br />
            {copy.heroSub}
          </p>

          <p className="hero-meta mono reveal">{copy.heroMeta}</p>

          <p className="role mono reveal" aria-live="polite">
            <span className="prompt">$</span> <Typed /><span className="caret"></span>
          </p>

          <div className="hero-actions reveal">
            <Link to="/stack" className="btn btn-lg btn-primary" id="cta-stack">{copy.viewStack}</Link>
            <Link to="/#contato" className="btn btn-lg btn-secondary" id="cta-contato">{copy.getInTouch}</Link>
          </div>
        </div>

        <div className="container deploy-wrap reveal">
          <div className="deploy" id="deploy">
            <div className="deploy-head">
              <div className="deploy-meta">
                <TriangleIcon />
                <span className="mono">felps/e2e-tests</span>
                <span className="branch mono"><BranchIcon /> main</span>
              </div>
              <span className="status"><i className="dot"></i> {copy.ready} · <span className="mono">4.21s</span></span>
            </div>

            <div className="deploy-body">
              <div className="deploy-col">
                <div className="col-title mono">login.spec.ts</div>
                <pre className="code" aria-label={copy.codeLabel}><code>
                  {codeLines.map((line, i) => (
                    <Fragment key={i}>{line}{i < codeLines.length - 1 ? '\n' : null}</Fragment>
                  ))}
                </code></pre>
              </div>
              <div className="deploy-col term-col">
                <div className="col-title mono">{copy.buildLogs}</div>
                <Terminal />
              </div>
            </div>
          </div>
        </div>

        <div className="container marquee-wrap reveal">
          <p className="marquee-label mono">{copy.tools}</p>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track" id="marquee-track">
              {[...TOOLS, ...TOOLS].map((tool, i) => <span key={i}>{tool}</span>)}
            </div>
          </div>
        </div>
        <BackgroundMoon />
      </section>

      <section className="section" id="sobre">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow mono">{copy.aboutEyebrow}</span>
            <h2>{copy.aboutTitleA}<br /><span className="fade">{copy.aboutTitleB}</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-text reveal">
              {copy.about.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>

            <div className="about-cards">
              {copy.cards.map((card, i) => (
                <article className="cell reveal" key={card.title}>
                  <span className="cell-ico">{CARD_ICONS[i]}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contato">
        <div className="container">
          <div className="cta reveal">
            <ParticleCanvas />
            <div className="cta-content">
              <h2>{copy.contactTitleA}<br /><span className="fade">{copy.contactTitleB}</span></h2>
              <p>{copy.contactText}</p>
              <div className="hero-actions center">
                <a className="btn btn-lg btn-primary" id="contact-github" href="https://github.com/Felpscripter" target="_blank" rel="noopener noreferrer">
                  <GitHubIcon />
                  github.com/Felpscripter
                </a>
                <a className="btn btn-lg btn-primary" id="contact-linkedin" href="https://www.linkedin.com/in/devfeliperibeiro" target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                  linkedin.com/in/devfeliperibeiro
                </a>
                <a className="btn btn-lg btn-primary" id="contact-email" href="mailto:felpscripter@gmail.com">
                  <MailIcon />
                  felpscripter@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
