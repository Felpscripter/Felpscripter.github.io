import { useEffect } from 'react';
import { useLanguage } from '../i18n.jsx';

const setMeta = (selector, content) => {
  const el = document.head.querySelector(selector);
  if (el && content) el.setAttribute('content', content);
};

export default function usePageMeta({ page, title, description, ogTitle }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', ogTitle);
    setMeta('meta[property="og:description"]', description);
    document.body.dataset.page = page;
  }, [page, title, description, ogTitle, language]);
}
