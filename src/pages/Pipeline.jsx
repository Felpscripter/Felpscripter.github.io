import { useEffect, useRef, useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import { CHECKLISTS } from '../data/pipelineData.js';
import { useLanguage } from '../i18n.jsx';

const COPY = {
  en: {
    metaTitle: 'Pipeline | Luiz Felipe Ribeiro – QA Engineer',
    metaDescription:
      'Quality pipeline of Luiz Felipe Ribeiro: discuss, test, investigate and release, from the early discussion of each feature through to production.',
    ogTitle: 'Pipeline | Luiz Felipe Ribeiro',
    titleA: 'Quality at every stage.',
    titleB: 'Confidence in every release.',
    copy: 'Copy',
    copied: 'Copied ✓',
    error: 'Error',
    flowLabel: 'Quality pipeline flow',
    flow: [
      { title: 'Discuss', detail: 'requirements · acceptance criteria · risks' },
      { title: 'Test', detail: 'web · mobile · API · database' },
      { title: 'Investigate', detail: 'logs · network traffic · root cause' },
      { title: 'Ready', detail: 'validated for production release', ready: true },
    ],
  },
  pt: {
    metaTitle: 'Pipeline | Luiz Felipe Ribeiro – Engenheiro de QA',
    metaDescription:
      'Pipeline de qualidade de Luiz Felipe Ribeiro: discutir, testar, investigar e entregar, desde a discussão inicial de cada funcionalidade até a produção.',
    ogTitle: 'Pipeline | Luiz Felipe Ribeiro',
    titleA: 'Qualidade em cada etapa.',
    titleB: 'Confiança em cada entrega.',
    copy: 'Copiar',
    copied: 'Copiado ✓',
    error: 'Erro',
    flowLabel: 'Fluxo do pipeline de qualidade',
    flow: [
      { title: 'Discutir', detail: 'requisitos · critérios de aceite · riscos' },
      { title: 'Testar', detail: 'web · mobile · API · banco de dados' },
      { title: 'Investigar', detail: 'logs · tráfego de rede · causa raiz' },
      { title: 'Pronto', detail: 'validado para entrega em produção', ready: true },
    ],
  },
};

export default function Pipeline() {
  const { language } = useLanguage();
  const copy = COPY[language];

  usePageMeta({
    page: 'pipeline',
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogTitle: copy.ogTitle,
  });

  const checklistRef = useRef(null);
  const timerRef = useRef(null);
  const [copyState, setCopyState] = useState('copy');

  useEffect(() => () => clearTimeout(timerRef.current), []);
  useEffect(() => setCopyState('copy'), [language]);

  const copyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(checklistRef.current.innerText);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyState('copy'), 1800);
  };

  return (
    <section className="section page" id="pipeline">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow mono">Pipeline</span>
          <h1>{copy.titleA}<br /><span className="fade">{copy.titleB}</span></h1>
        </div>

        <div className="pipeline reveal">
          <div className="deploy">
            <div className="deploy-head">
              <div className="deploy-meta"><span className="mono">release-checklist.md</span></div>
              <button className="copy" id="copy-checklist" type="button" onClick={copyChecklist}>{copy[copyState]}</button>
            </div>
            <pre className="code" id="checklist-code" ref={checklistRef}><code>{CHECKLISTS[language]}</code></pre>
          </div>

          <ul className="flow" aria-label={copy.flowLabel}>
            {copy.flow.map((item) => (
              <li className={'flow-item' + (item.ready ? ' ready' : '')} key={item.title}>
                <span className="flow-dot"></span>
                <div><b>{item.title}</b><span className="mono">{item.detail}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
