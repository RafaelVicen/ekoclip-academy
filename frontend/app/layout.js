// Ficheiro: frontend/app/layout.js (Código Corrigido e Atualizado)

// Importa os nossos estilos globais
import "./globals.css";

// Importa os nossos componentes Header e Footer
import Header from "./components/Header";
import Footer from "./components/Footer";

// Metadata do site (Título e Descrição padrão)
export const metadata = {
  title: "EkoClip Academy",
  description: "Aprende novas habilidades com os nossos cursos online.",
};

// Este é o "molde" principal para todas as páginas
export default function RootLayout({ children }) {
  return (
    // Define a língua como Português de Angola
    <html lang="pt-AO"> 
      {/* O body agora usa os estilos definidos em globals.css */}
      <body> 
        {/* Estrutura para empurrar o rodapé para baixo */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          {/* Adiciona o nosso Cabeçalho */}
          <Header /> 
          
          {/* O conteúdo da página específica será renderizado aqui */}
          <main style={{ flexGrow: 1 }}> 
            {children} 
          </main>
          
          {/* Adiciona o nosso Rodapé */}
          <Footer /> 
        </div>
      </body>
    </html>
  );
}