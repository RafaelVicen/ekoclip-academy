// Ficheiro: frontend/app/components/Footer.js
import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.mainFooter}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className={styles.footerNav}>
            {/* Links para futuras páginas */}
            <Link href="/sobre">Sobre Nós</Link> | <Link href="/privacidade">Política de Privacidade</Link> | <Link href="/termos">Termos de Uso</Link>
        </div>
        <p className={styles.copyright}>© {new Date().getFullYear()} EkoClip Academy | Todos os direitos reservados.</p>
        <p><small>Desenvolvido por Rafael Vicente </small></p>
      </div>
    </footer>
  );
}