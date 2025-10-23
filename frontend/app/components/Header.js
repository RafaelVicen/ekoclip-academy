// Ficheiro: frontend/app/components/Header.js
import Link from 'next/link'; // Importante para links internos no Next.js
import styles from './Header.module.css'; // Vamos criar este ficheiro de estilo

export default function Header() {
  return (
    <header className={styles.mainHeader}>
      <div className="container"> {/* Usaremos a classe global container */}
        <Link href="/" className={styles.logo}>EkoClip Academy</Link>
        <nav className={styles.mainNav}>
          <ul>
            <li><Link href="/">Cursos</Link></li>
            <li><Link href="/login">Login</Link></li> 
            {/* Adicionaremos mais links depois */}
          </ul>
        </nav>
        {/* Poderíamos adicionar um botão hambúrguer aqui depois */}
      </div>
    </header>
  );
}