import usePageMeta from '../hooks/usePageMeta.js';
import { useLanguage } from '../i18n.jsx';

const COPY = {
  en: {
    metaTitle: 'Process | Luiz Felipe Ribeiro – QA Engineer',
    metaDescription:
      'How Luiz Felipe Ribeiro ensures quality: understand, test, automate and release, from the early discussion of each feature through to production.',
    ogTitle: 'Process | Luiz Felipe Ribeiro',
    eyebrow: 'Process',
    titleA: 'How I ensure quality.',
    titleB: 'From requirement to release.',
    steps: [
      {
        title: 'Understand',
        text: <>I read requirements and stories in <b>Jira</b>, map risks and acceptance criteria, and join the discussion before development starts.</>,
      },
      {
        title: 'Test',
        text: <>Functional, regression, exploratory, integration, smoke and acceptance testing across <b>web, mobile, APIs and databases</b>, with <b>Postman</b>, <b>DevTools</b> and <b>SQL</b>.</>,
      },
      {
        title: 'Automate',
        text: <>Critical scenarios become tests in <b>JavaScript/TypeScript + Playwright</b>, versioned in <b>Git</b> and <b>GitHub</b>.</>,
      },
      {
        title: 'Release',
        text: <>I validate in <b>Docker</b> environments, investigate failures until I understand their cause, and check production releases so the team can ship with confidence.</>,
      },
    ],
  },
  pt: {
    metaTitle: 'Processo | Luiz Felipe Ribeiro – Engenheiro de QA',
    metaDescription:
      'Como Luiz Felipe Ribeiro garante a qualidade: entender, testar, automatizar e entregar, desde a discussão inicial de cada funcionalidade até a produção.',
    ogTitle: 'Processo | Luiz Felipe Ribeiro',
    eyebrow: 'Processo',
    titleA: 'Como eu garanto a qualidade.',
    titleB: 'Do requisito à entrega.',
    steps: [
      {
        title: 'Entender',
        text: <>Leio requisitos e histórias no <b>Jira</b>, mapeio riscos e critérios de aceite e participo da discussão antes do desenvolvimento começar.</>,
      },
      {
        title: 'Testar',
        text: <>Testes funcionais, de regressão, exploratórios, de integração, smoke e de aceite em <b>web, mobile, APIs e bancos de dados</b>, com <b>Postman</b>, <b>DevTools</b> e <b>SQL</b>.</>,
      },
      {
        title: 'Automatizar',
        text: <>Cenários críticos viram testes em <b>JavaScript/TypeScript + Playwright</b>, versionados no <b>Git</b> e no <b>GitHub</b>.</>,
      },
      {
        title: 'Entregar',
        text: <>Valido em ambientes <b>Docker</b>, investigo as falhas até entender a causa e confiro as entregas em produção para o time entregar com confiança.</>,
      },
    ],
  },
};

export default function Process() {
  const { language } = useLanguage();
  const copy = COPY[language];

  usePageMeta({
    page: 'process',
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogTitle: copy.ogTitle,
  });

  return (
    <section className="section page" id="process">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow mono">{copy.eyebrow}</span>
          <h1>{copy.titleA}<br /><span className="fade">{copy.titleB}</span></h1>
        </div>
        <ol className="steps">
          {copy.steps.map((step, i) => (
            <li className="step reveal" key={step.title}>
              <span className="step-n mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
