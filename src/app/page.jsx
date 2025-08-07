import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Header/Navigation */}
      <header className={styles.header}>
        <div className="container">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <h2>SR Frio</h2>
            </div>
            <div className={styles.navLinks}>
              <a href="#home">Início</a>
              <a href="#services">Serviços</a>
              <a href="#about">Sobre</a>
              <a href="#contact">Contato</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className="fade-in-up">
                Especialistas em <span className={styles.highlight}>Climatização</span> e Serviços Residenciais
              </h1>
              <p className="fade-in-up">
                Mais de 10 anos de experiência oferecendo soluções completas em ar condicionado, 
                reparos residenciais e móveis planejados sob medida. Qualidade e confiança garantidas.
              </p>
              <div className={styles.heroButtons}>
                <a href="#contact" className="btn btn-primary">
                  Solicitar Orçamento
                </a>
                <a href="#services" className="btn btn-secondary">
                  Nossos Serviços
                </a>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image
                src="/img/5e06dea9-6ae2-4f0a-9cf7-630367336cc4.jpeg"
                alt="SR Frio - Empresa de Climatização"
                width={600}
                height={400}
                className={styles.companyImage}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`${styles.services} section-light`}>
        <div className="container">
          <div className="text-center mb-4">
            <h2>Nossos Serviços</h2>
            <p>Soluções completas para sua casa e empresa</p>
          </div>
          
          <div className="grid grid-2">
            <div className="card">
              <div className={styles.serviceIcon}>❄️</div>
              <h3>Ar Condicionado</h3>
              <ul className={styles.serviceList}>
                <li>Instalação profissional</li>
                <li>Desinstalação segura</li>
                <li>Manutenção preventiva e corretiva</li>
                <li>Reparos em placas inverter</li>
              </ul>
            </div>

            <div className="card">
              <div className={styles.serviceIcon}>🔧</div>
              <h3>Reparos Residenciais</h3>
              <ul className={styles.serviceList}>
                <li>Troca de torneiras e chuveiros</li>
                <li>Instalação de registros de água</li>
                <li>Troca de tomadas e interruptores</li>
                <li>Instalação de lâmpadas e lustres</li>
              </ul>
            </div>

            <div className="card">
              <div className={styles.serviceIcon}>🪑</div>
              <h3>Móveis Planejados</h3>
              <ul className={styles.serviceList}>
                <li>Projetos sob medida</li>
                <li>Design personalizado</li>
                <li>Instalação profissional</li>
                <li>Materiais de qualidade</li>
              </ul>
            </div>

            <div className="card">
              <div className={styles.serviceIcon}>⚡</div>
              <h3>Serviços Elétricos</h3>
              <ul className={styles.serviceList}>
                <li>Instalações elétricas residenciais</li>
                <li>Manutenção preventiva</li>
                <li>Diagnóstico de problemas</li>
                <li>Atendimento de emergência</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2>Sobre a SR Frio</h2>
              <p className={styles.aboutText}>
                A SR Frio é uma empresa especializada em serviços de climatização e soluções residenciais, 
                com mais de 10 anos de experiência no mercado. Nascemos da paixão por oferecer conforto 
                e qualidade de vida para nossos clientes.
              </p>
              <p className={styles.aboutText}>
                Nossa equipe é formada por técnicos qualificados e certificados, sempre atualizados com 
                as mais recentes tecnologias do setor. Trabalhamos com as melhores marcas do mercado e 
                oferecemos garantia em todos os nossos serviços.
              </p>
              <p className={styles.aboutText}>
                Seja para instalação de ar condicionado, reparos residenciais ou móveis planejados, 
                nossa missão é superar as expectativas dos clientes com atendimento personalizado 
                e soluções eficientes.
              </p>
              <div className={styles.aboutFeatures}>
                <div className={styles.aboutFeature}>
                  <span>🏆</span>
                  <span>Empresa certificada e licenciada</span>
                </div>
                <div className={styles.aboutFeature}>
                  <span>👥</span>
                  <span>Equipe especializada e treinada</span>
                </div>
                <div className={styles.aboutFeature}>
                  <span>🔧</span>
                  <span>Equipamentos modernos e seguros</span>
                </div>
              </div>
            </div>
            <div className={styles.aboutImage}>
              <div className={styles.missionCard}>
                <h3>Nossa Missão</h3>
                <p>Proporcionar conforto térmico e soluções residenciais de qualidade, sempre com excelência no atendimento.</p>
              </div>
              <div className={styles.visionCard}>
                <h3>Nossa Visão</h3>
                <p>Ser referência em climatização e serviços residenciais na região, reconhecida pela qualidade e confiabilidade.</p>
              </div>
              <div className={styles.valuesCard}>
                <h3>Nossos Valores</h3>
                <p>Qualidade, pontualidade, transparência, respeito ao cliente e compromisso com a excelência.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={`${styles.whyChoose} section-light`}>
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2>Por que nos escolher?</h2>
              <div className={styles.features}>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <div>
                    <h4>Experiência Comprovada</h4>
                    <p>Mais de uma década no mercado com milhares de clientes satisfeitos</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <div>
                    <h4>Atendimento Rápido</h4>
                    <p>Resposta em até 24h e agendamento flexível</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <div>
                    <h4>Garantia Total</h4>
                    <p>Todos os serviços com garantia e suporte pós-venda</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <div>
                    <h4>Preços Justos</h4>
                    <p>Orçamentos transparentes sem custos ocultos</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.statsGrid}>
              <div className={styles.stat}>
                <h3>500+</h3>
                <p>Clientes Atendidos</p>
              </div>
              <div className={styles.stat}>
                <h3>10+</h3>
                <p>Anos de Experiência</p>
              </div>
              <div className={styles.stat}>
                <h3>24h</h3>
                <p>Atendimento de Emergência</p>
              </div>
              <div className={styles.stat}>
                <h3>100%</h3>
                <p>Satisfação Garantida</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`${styles.contact} section-light`}>
        <div className="container">
          <div className="text-center mb-4">
            <h2>Entre em Contato</h2>
            <p>Solicite seu orçamento sem compromisso</p>
          </div>
          
          <div className="grid grid-2">
            <div className={styles.contactInfo}>
              <h3>Fale Conosco</h3>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📱</span>
                <div>
                  <h4>WhatsApp</h4>
                  <p>(11) 99999-9999</p>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📧</span>
                <div>
                  <h4>E-mail</h4>
                  <p>contato@srfrio.com.br</p>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <div>
                  <h4>Atendimento</h4>
                  <p>São Paulo e Região Metropolitana</p>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>🕒</span>
                <div>
                  <h4>Horário</h4>
                  <p>Segunda à Sexta: 8h às 18h<br />Sábado: 8h às 12h</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3>Solicite um Orçamento</h3>
              <form className={styles.contactForm}>
                <input type="text" placeholder="Seu nome" required />
                <input type="email" placeholder="Seu e-mail" required />
                <input type="tel" placeholder="Seu telefone" required />
                <select required>
                  <option value="">Selecione o serviço</option>
                  <option value="ar-condicionado">Ar Condicionado</option>
                  <option value="reparos">Reparos Residenciais</option>
                  <option value="moveis">Móveis Planejados</option>
                  <option value="eletrica">Serviços Elétricos</option>
                </select>
                <textarea placeholder="Descreva seu projeto ou necessidade" rows="4"></textarea>
                <button type="submit" className="btn btn-primary">
                  Enviar Solicitação
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div>
              <h3>SR Frio</h3>
              <p>Especialistas em climatização e serviços residenciais</p>
            </div>
            <div>
              <p>&copy; 2025 SR Frio. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
