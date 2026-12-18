import { BugIcon } from './Icons.jsx';
import { useLanguage } from '../i18n.jsx';

export default function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-in">
        <div className="footer-left">
          <BugIcon />
          <span>
            © 2026 Luiz Felipe Ribeiro · {language === 'pt' ? 'Engenheiro de QA' : 'QA Engineer'}
          </span>
        </div>
      </div>
    </footer>
  );
}
