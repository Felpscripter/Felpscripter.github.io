import React from 'react';

export const PHRASES = {
  en: [
    'QA Engineer',
    'Web, Mobile and API Testing',
    'Test Automation with TypeScript + Playwright',
    'Risk-Based Testing',
  ],
  pt: [
    'Engenheiro de QA',
    'Testes Web, Mobile e de API',
    'Automação de Testes com TypeScript + Playwright',
    'Testes Baseados em Risco',
  ],
};

export const TERM_LINES = [
  <React.Fragment key="1"><span className="muted">$</span> npx playwright test</React.Fragment>,
  <React.Fragment key="2"><span className="check">✓</span> valid login <i>1.4s</i></React.Fragment>,
  <React.Fragment key="3"><span className="check">✓</span> api status 200 <i>0.3s</i></React.Fragment>,
  <React.Fragment key="4"><span className="check">✓</span> query orders <i>0.2s</i></React.Fragment>,
];

const K = ({ children }) => <span className="c-k">{children}</span>;
const F = ({ children }) => <span className="c-f">{children}</span>;
const S = ({ children }) => <span className="c-s">{children}</span>;
const C = ({ children }) => <span className="c-c">{children}</span>;

const codeLines = (comment) => [
  <React.Fragment key="c1"><K>import</K>{' { test, expect } '}<K>from</K>{' '}<S>'@playwright/test'</S>;</React.Fragment>,
  '',
  <React.Fragment key="c2"><F>test</F>{'('}<S>'valid login'</S>{', '}<K>async</K>{' ({ page }) => {'}</React.Fragment>,
  <React.Fragment key="c3">{'  '}<K>await</K>{' page.'}<F>goto</F>{'('}<S>'/login'</S>{');'}</React.Fragment>,
  <React.Fragment key="c4">{'  '}<K>await</K>{' page.'}<F>getByLabel</F>{'('}<S>'Email'</S>{').'}<F>fill</F>{'('}<S>'qa@test.com'</S>{');'}</React.Fragment>,
  <React.Fragment key="c5">{'  '}<K>await</K>{' page.'}<F>getByLabel</F>{'('}<S>'Password'</S>{').'}<F>fill</F>{'('}<S>'********'</S>{');'}</React.Fragment>,
  <React.Fragment key="c6">{'  '}<K>await</K>{' page.'}<F>getByRole</F>{'('}<S>'button'</S>{', { name: '}<S>'Sign in'</S>{' }).'}<F>click</F>{'();'}</React.Fragment>,
  '',
  <React.Fragment key="c7">{'  '}<C>{comment}</C></React.Fragment>,
  <React.Fragment key="c8">{'  '}<K>await</K>{' '}<F>expect</F>{'(page).'}<F>toHaveURL</F>{'('}<S>'/dashboard'</S>{');'}</React.Fragment>,
  <React.Fragment key="c9">{'});'}</React.Fragment>,
];

export const CODE_LINES = {
  en: codeLines('// quality is a requirement, not an extra'),
  pt: codeLines('// qualidade é um requisito, não um extra'),
};

export const TOOLS = [
  'Playwright', 'TypeScript', 'JavaScript', 'Postman',
  'Docker', 'Jira', 'MySQL', 'MongoDB',
  'Git', 'GitHub', 'Chrome DevTools', 'SQL',
];
