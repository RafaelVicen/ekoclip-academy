// Ficheiro: frontend/app/page.js (Atualizado com a Grelha de Cursos)

// Importa Link para navegação interna
import Link from 'next/link'; 
// Importa Image do Next.js para otimização (opcional, mas bom)
import Image from 'next/image'; 

export default function Home() {
  return (
    <main className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
      
      {/* Título e Subtítulo da Página */}
      <h2 className="page-title">EkoClip Academy</h2>
      <p className="page-subtitle">Aprende novas habilidades com os nossos cursos online. Pagamento seguro via Multicaixa Express e Transferência.</p>

      {/* GRELHA DE CURSOS */}
      <div className="course-grid"> 
          
          {/* CURSO 1: AUTOMAQUILHAGEM */}
          <div className="course-card">
              {/* Ajusta o caminho e nome da imagem conforme necessário */}
              <Image 
                  src="/images/capa-curso-maquilhagem.png" // Caminho relativo à pasta `public`
                  alt="Curso de Automaquilhagem" 
                  width={500} // Largura da imagem original
                  height={281} // Altura da imagem original (mantém a proporção 16:9)
                  layout="responsive" // Faz a imagem adaptar-se
                  className="course-cover" // A nossa classe CSS
              />
              <div className="course-info">
                  <h3>Curso de Automaquilhagem</h3>
                  <p className="course-description">Aprende a realçar a tua beleza, desde a base perfeita até pestanas postiças.</p>
                  <div className="course-price">10.000,00 Kz</div>
                  <div className="course-buttons">
                      {/* Link direto para o PDF (coloca o PDF na pasta `public/previews`) */}
                      <a href="/previews/preview-maquilhagem.pdf" className="btn-secondary" download>Baixar Prévia (PDF)</a>
                      {/* Link para a página de pedido */}
                      <Link href="/pedido-curso?curso=automaquilhagem&price=10000" className="btn-primary">Inscrever-se Agora</Link>
                  </div>
              </div>
          </div>

          {/* CURSO 2: PRODUÇÃO MUSICAL */}
          <div className="course-card">
              <Image 
                  src="/images/capa-curso-producao.jpg" 
                  alt="Curso de Produção Musical" 
                  width={500} 
                  height={281}
                  layout="responsive" 
                  className="course-cover"
              />
              <div className="course-info">
                  <h3>Curso "Produção Musical DO ZERO!"</h3>
                  <p className="course-description">Domina o software, cria beats e aprende a mixar as tuas músicas como um profissional.</p>
                  <div className="course-price">15.000,00 Kz</div>
                  <div className="course-buttons">
                      <a href="/previews/preview-producao.pdf" className="btn-secondary" download>Baixar Prévia (PDF)</a>
                      <Link href="/pedido-curso?curso=producao-musical&price=15000" className="btn-primary">Inscrever-se Agora</Link>
                  </div>
              </div>
          </div>
          
          {/* Adiciona mais cursos aqui seguindo o mesmo modelo */}

      </div> 
      {/* FIM DA GRELHA DE CURSOS */}
      
    </main>
  );
}