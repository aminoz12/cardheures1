import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchQuery, 'Service:', selectedService);
  };

  const services = [
    'Vidange', 'Révision', 'Pneus', 'Freinage', 'Climatisation', 
    'Batterie', 'Embrayage', 'Amortisseurs', 'Courroie', 'Filtres'
  ];

  const cities = [
    'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 
    'Strasbourg', 'Montpellier', 'Bordeaux', 'Lille', 'Rennes'
  ];

  return (
    <div className="app">
      {/* Header */}
      <header className="fixter-header">
        <div className="fixter-container">
          <div className="fixter-header-content">
            <div className="fixter-logo-section">
              <div className="fixter-logo">
                <div className="fixter-logo-icon">F</div>
                <span className="fixter-logo-text">Fixter</span>
              </div>
              <nav className="fixter-nav">
                <a href="#" className="fixter-nav-link">Comment ça marche</a>
                <a href="#" className="fixter-nav-link fixter-nav-dropdown">
                  Nos Services
                  <span className="fixter-dropdown-arrow">▼</span>
                </a>
                <a href="#" className="fixter-nav-link fixter-nav-dropdown">
                  Nos garages
                  <span className="fixter-dropdown-arrow">▼</span>
                </a>
                <a href="#" className="fixter-nav-link fixter-nav-dropdown">
                  Blog
                  <span className="fixter-dropdown-arrow">▼</span>
                </a>
              </nav>
            </div>
            <div className="fixter-header-right">
              <div className="fixter-phone">01 76 39 05 37</div>
              <button className="fixter-cta-btn">
                Vous etes Garagiste?
                <span className="fixter-arrow">→</span>
              </button>
              <Link href="/auth/login" className="fixter-login">Connexion</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Promotional Banner */}
      <div className="fixter-promo-banner">
        <div className="fixter-container">
          <div className="fixter-promo-content">
            <span className="fixter-tag-icon">🏷️</span>
            <span className="fixter-promo-text">-30% sur le contrôle technique, la révision et la vidange (jusqu'au 31/10)</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="fixter-hero">
        <div className="fixter-container">
          <div className="fixter-hero-layout">
            <div className="fixter-hero-left">
              <h1 className="fixter-hero-title">
                N'entretenez plus votre voiture.
              </h1>
              <p className="fixter-hero-subtitle">
                Révision, vidange, entretien... Fixter vient chercher votre voiture et s'occupe de tout.
              </p>
              <button className="fixter-hero-cta">
                Vous etes Garagiste?
                <span className="fixter-hero-arrow">→</span>
              </button>
              <div className="fixter-social-proof">
                <div className="fixter-trustpilot">
                  <span className="fixter-excellent">Excellent</span>
                  <div className="fixter-stars">
                    <span className="fixter-star">★</span>
                    <span className="fixter-star">★</span>
                    <span className="fixter-star">★</span>
                    <span className="fixter-star">★</span>
                    <span className="fixter-star-half">★</span>
                  </div>
                  <span className="fixter-trustpilot-text">Trustpilot</span>
                </div>
                <div className="fixter-partnership">
                  <span className="fixter-avec">avec</span>
                  <div className="fixter-renault-logo">
                    <div className="fixter-renault-text">Renault</div>
                    <div className="fixter-renault-text">Group</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="fixter-hero-right">
              <div className="fixter-car-container">
                <div className="fixter-car-image">
                  <img 
                    src="/herocar.png" 
                    alt="White car illustration" 
                    className="fixter-car-img"
                  />
                </div>
                <div className="fixter-figures">
                  <div className="fixter-figure fixter-figure-1"></div>
                  <div className="fixter-figure fixter-figure-2"></div>
                </div>
                <div className="fixter-badge">
                  <div className="fixter-checkmark">✓</div>
                  <span className="fixter-badge-text">Collecte & Restitution à domicile inclus</span>
                </div>
                <div className="fixter-background-lines">
                  <div className="fixter-line fixter-line-1"></div>
                  <div className="fixter-line fixter-line-2"></div>
                  <div className="fixter-line fixter-line-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works">
        <div className="container">
          <div className="how-it-works-header">
            <h4 className="how-it-works-subtitle">COMMENT ÇA FONCTIONNE</h4>
            <h3 className="how-it-works-title">Réservez votre RDV en suivant 3 étapes simple</h3>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-icon step-icon-1">
                <div className="icon-tag">🏷️</div>
              </div>
              <h4 className="step-title">Comparez les prix</h4>
              <p className="step-description">
                Lorem ipsum dolor sit amet elitr
              </p>
                </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-icon step-icon-2">
                <div className="icon-star">⭐</div>
              </div>
              <h4 className="step-title">Vérifiez la réputation</h4>
              <p className="step-description">
                Lorem ipsum dolor sit amet elitr
              </p>
                </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-icon step-icon-3">
                <div className="icon-calendar">📅</div>
              </div>
              <h4 className="step-title">Choisissez un créneau</h4>
              <p className="step-description">
                Lorem ipsum dolor sit amet elitr
              </p>
            </div>
                </div>
                </div>
      </section>

      {/* Why book with Cars d'Heure */}
      <section className="why-book">
        <div className="container">
          <div className="why-book-layout">
            <div className="why-book-left">
              <div className="illustration-container">
                <div className="smartphone">
                  <div className="phone-screen">
                    <div className="map-view">
                      <div className="route-line"></div>
                      <div className="location-pin"></div>
                    </div>
                  </div>
                </div>
                <div className="car-illustration">
                  <div className="car-body"></div>
                  <div className="car-wheels">
                    <div className="wheel"></div>
                    <div className="wheel"></div>
                  </div>
                </div>
                <div className="mechanic-figure">
                  <div className="mechanic-body"></div>
                  <div className="mechanic-head"></div>
                  <div className="mechanic-wrench"></div>
                </div>
                <div className="floating-icons">
                  <div className="floating-icon speedometer">📊</div>
                  <div className="floating-icon wrench">🔧</div>
                  <div className="floating-icon wheel">⚙️</div>
                </div>
                <div className="warning-triangle">⚠️</div>
                <div className="location-pin-large">📍</div>
              </div>
            </div>
            
            <div className="why-book-right">
              <div className="why-book-header">
                <h4 className="why-book-subtitle">S'OCCUPER DE SON VÉHICULE EST DEVENU SIMPLE !</h4>
                <h3 className="why-book-title">Pourquoi prendre rendez-vous avec Cars d'Heure</h3>
                <div className="title-underline"></div>
              </div>
              
              <div className="why-book-steps">
                <div className="why-step">
                  <div className="why-step-icon">
                    <div className="icon-search">🔍</div>
                  </div>
                  <div className="why-step-content">
                    <h4 className="why-step-title">Rechercher</h4>
                    <p className="why-step-description">
                      Accédez en temps réel aux disponibilités des garages près de chez vous
                    </p>
                  </div>
                </div>
                
                <div className="why-step">
                  <div className="why-step-icon">
                    <div className="icon-calendar">📅</div>
                  </div>
                  <div className="why-step-content">
                    <h4 className="why-step-title">Réserver</h4>
                    <p className="why-step-description">
                      Réservez à tout moment un rdv chez un professionnel
                    </p>
                  </div>
                </div>
                
                <div className="why-step">
                  <div className="why-step-icon">
                    <div className="icon-check">✅</div>
                  </div>
                  <div className="why-step-content">
                    <h4 className="why-step-title">Valider</h4>
                    <p className="why-step-description">
                      Recevez votre devis personnalisé validé par l'expert
                    </p>
                  </div>
                </div>
                
                <div className="why-step">
                  <div className="why-step-icon">
                    <div className="icon-car">🚗</div>
                  </div>
                  <div className="why-step-content">
                    <h4 className="why-step-title">Déposer</h4>
                    <p className="why-step-description">
                      Déposez votre véhicule auprès du professionnel choisi et réglez votre prestation à la fin de la réalisation
                    </p>
                  </div>
                </div>
              </div>
            </div>
                </div>
                </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="services-header">
            <h3 className="services-title">Quelles prestations souhaitez-vous réaliser ?</h3>
            <p className="services-subtitle">Avec Cars d'Heure, faciliter les interventions sur votre véhicule !</p>
              </div>
          
          <div className="services-cards">
            <div className="service-card">
              <div className="service-image">
                <div className="service-image-placeholder">
                  <div className="mechanic-painting">
                    <div className="spray-booth">
                      <div className="car-part"></div>
                      <div className="mechanic-figure">
                        <div className="mechanic-body"></div>
                        <div className="mechanic-head"></div>
                        <div className="spray-gun"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="heart-icon">♡</div>
              </div>
              <div className="service-rating">8.9 (350 avis)</div>
              <h4 className="service-name">Carrosserie</h4>
              <div className="service-price">A partir de : <span className="price-highlight">185.00€</span></div>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <span className="detail-text">1h30</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">75004 Paris</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">Ven. 11 Févr.</span>
                </div>
              </div>
              <button className="service-btn">Prenez rendez-vous</button>
            </div>
            
            <div className="service-card">
              <div className="service-image">
                <div className="service-image-placeholder">
                  <div className="mechanic-painting">
                    <div className="spray-booth">
                      <div className="car-part"></div>
                      <div className="mechanic-figure">
                        <div className="mechanic-body"></div>
                        <div className="mechanic-head"></div>
                        <div className="spray-gun"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="heart-icon">♡</div>
              </div>
              <div className="service-rating">8.9 (350 avis)</div>
              <h4 className="service-name">Carrosserie</h4>
              <div className="service-price">A partir de : <span className="price-highlight">185.00€</span></div>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <span className="detail-text">1h30</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">75004 Paris</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">Ven. 11 Févr.</span>
                </div>
              </div>
              <button className="service-btn">Prenez rendez-vous</button>
            </div>
            
            <div className="service-card">
              <div className="service-image">
                <div className="service-image-placeholder">
                  <div className="mechanic-painting">
                    <div className="spray-booth">
                      <div className="car-part"></div>
                      <div className="mechanic-figure">
                        <div className="mechanic-body"></div>
                        <div className="mechanic-head"></div>
                        <div className="spray-gun"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="heart-icon">♡</div>
              </div>
              <div className="service-rating">8.9 (350 avis)</div>
              <h4 className="service-name">Carrosserie</h4>
              <div className="service-price">A partir de : <span className="price-highlight">185.00€</span></div>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <span className="detail-text">1h30</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">75004 Paris</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">Ven. 11 Févr.</span>
                </div>
              </div>
              <button className="service-btn">Prenez rendez-vous</button>
            </div>
            
            <div className="service-card">
              <div className="service-image">
                <div className="service-image-placeholder">
                  <div className="mechanic-painting">
                    <div className="spray-booth">
                      <div className="car-part"></div>
                      <div className="mechanic-figure">
                        <div className="mechanic-body"></div>
                        <div className="mechanic-head"></div>
                        <div className="spray-gun"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="heart-icon">♡</div>
              </div>
              <div className="service-rating">8.9 (350 avis)</div>
              <h4 className="service-name">Carrosserie</h4>
              <div className="service-price">A partir de : <span className="price-highlight">185.00€</span></div>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <span className="detail-text">1h30</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">75004 Paris</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">Ven. 11 Févr.</span>
                </div>
              </div>
              <button className="service-btn">Prenez rendez-vous</button>
            </div>
          </div>
          
          <div className="view-more-container">
            <button className="view-more-btn">Voir plus de prestations</button>
          </div>
            </div>
      </section>

      {/* Cities */}
      <section className="cities">
        <div className="container">
          <div className="cities-header">
            <h3 className="cities-title">Nos professionnels près de chez vous</h3>
            <p className="cities-subtitle">Retrouvez nos experts partout en France, à tout moment où</p>
          </div>
          
          <div className="cities-grid">
            <div className="city-card">
              <div className="city-image paris">
                <div className="city-overlay">
                  <span className="city-name">Paris</span>
              </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image marseille">
                <div className="city-overlay">
                  <span className="city-name">Marseille</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image lyon">
                <div className="city-overlay">
                  <span className="city-name">Lyon</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image toulouse">
                <div className="city-overlay">
                  <span className="city-name">Toulouse</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image nice">
                <div className="city-overlay">
                  <span className="city-name">Nice</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image nantes">
                <div className="city-overlay">
                  <span className="city-name">Nantes</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image lille">
                <div className="city-overlay">
                  <span className="city-name">Lille</span>
                </div>
              </div>
            </div>
            
            <div className="city-card">
              <div className="city-image rennes">
                <div className="city-overlay">
                  <span className="city-name">Rennes</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="more-cities-container">
            <button className="more-cities-btn">Plus de villes</button>
          </div>
        </div>
      </section>

      {/* Cars d'Heure Pro */}
      <section className="cars-pro">
        <div className="cars-pro-container">
          <div className="cars-pro-content">
            <div className="cars-pro-left">
              <h3 className="cars-pro-title">Vous êtes professionnel de l'automobile ?</h3>
              <p className="cars-pro-subtitle">Renforcez votre confort de travail grâce à Cars d'Heure</p>
              
              <div className="cars-pro-benefits">
                <div className="benefit-item">
                  <div className="benefit-dot"></div>
                  <p className="benefit-text">Augmentez votre activité grâce à une meilleure visibilité en ligne</p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-dot"></div>
                  <p className="benefit-text">Améliorez votre quotidien en réduisant les appels téléphoniques</p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-dot"></div>
                  <p className="benefit-text">Facilitez aux automobilistes l'accès à vos prestations</p>
                </div>
              </div>
              
              <button className="cars-pro-btn">Cars d'Heure Pro</button>
            </div>
            
            <div className="cars-pro-right">
              <div className="cars-pro-illustration">
                <div className="white-curve"></div>
                <div className="car-illustration">
                  <div className="car-body"></div>
                  <div className="car-wheels">
                    <div className="wheel"></div>
                    <div className="wheel"></div>
                  </div>
                  <div className="car-headlights"></div>
                  <div className="car-windshield"></div>
                </div>
                <div className="mechanic-figure">
                  <div className="mechanic-body"></div>
                  <div className="mechanic-head"></div>
                  <div className="mechanic-cap"></div>
                  <div className="mechanic-beard"></div>
                  <div className="wrench-left"></div>
                  <div className="wrench-right"></div>
                </div>
                <div className="gear-large"></div>
                <div className="gear-small"></div>
                <div className="decorative-shapes">
                  <div className="shape-1"></div>
                  <div className="shape-2"></div>
                  <div className="shape-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h3 className="testimonials-title">La meilleur des publicité, est un client satisfait</h3>
          
          <div className="testimonial-card">
            <button className="testimonial-nav testimonial-nav-left">
              <span className="nav-icon">‹</span>
            </button>
            
            <div className="testimonial-content">
              <div className="testimonial-left">
                <div className="reviewer-card">
                  <div className="reviewer-image">
                    <div className="profile-placeholder">
                      <div className="profile-avatar">
                        <div className="avatar-head"></div>
                        <div className="avatar-body"></div>
                      </div>
                    </div>
                  </div>
                  <div className="reviewer-info">
                    <h4 className="reviewer-name">Mathew Roberts</h4>
                    <p className="reviewer-date">27 Sept. 2022</p>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-right">
                <div className="quote-mark quote-open">"</div>
                <p className="testimonial-text">
                  Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.
                </p>
                <div className="quote-mark quote-close">"</div>
              </div>
            </div>
            
            <button className="testimonial-nav testimonial-nav-right">
              <span className="nav-icon">›</span>
            </button>
          </div>
          
          <div className="testimonial-pagination">
            <div className="pagination-dot active"></div>
            <div className="pagination-dot"></div>
            <div className="pagination-dot"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section footer-brand">
              <div className="footer-logo">
                <div className="logo-icon">🚗</div>
                <div className="logo-text">
                  <span className="logo-cars">Cars</span>
                  <span className="logo-heure">d'Heure</span>
                </div>
              </div>
              <p className="footer-description">
                Cars d'Heure vous propose un large choix de professionnels pour la réparation et l'entretien de votre véhicule aux meilleurs prix. Trouvez les informations sur nos établissements partenaires et réservez votre rendez-vous en quelques clics. Proximité, prix et qualité sont nos priorités.
              </p>
            </div>
            
            <div className="footer-section">
              <h5 className="footer-subtitle">A propos de Cars d'Heure</h5>
              <ul className="footer-links">
                <li><a href="#">Qui sommes-nous?</a></li>
                <li><a href="#">Rejoignez-nous</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Les prestations</a></li>
                <li><a href="#">Besoin d'aide?</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h5 className="footer-subtitle">Contact</h5>
              <div className="contact-info">
                <p className="contact-item">contact@carsdheure.com</p>
                <p className="contact-item">+33 1 64 32 88 88</p>
              </div>
            </div>
          </div>
          
          <div className="footer-divider"></div>
          
          <div className="footer-bottom">
            <div className="footer-bottom-left">
              <p>Copyright © 2022 CARS D'HEURE, Tous droits réservés.</p>
            </div>
            <div className="footer-bottom-right">
              <a href="#" className="footer-legal-link">Termes et Conditions</a>
              <a href="#" className="footer-legal-link">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .app {
          min-height: 100vh;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .fixter-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* Fixter Header */
        .fixter-header {
          background: #4a1a5c;
          color: white;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .fixter-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }

        .fixter-logo-section {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .fixter-logo {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .fixter-logo-icon {
          width: 32px;
          height: 32px;
          background: #fbbf24;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 18px;
          color: #4a1a5c;
        }

        .fixter-logo-text {
          font-size: 24px;
          font-weight: bold;
          color: white;
        }

        .fixter-nav {
          display: flex;
          gap: 30px;
          align-items: center;
        }

        .fixter-nav-link {
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .fixter-nav-link:hover {
          color: #fbbf24;
        }

        .fixter-dropdown-arrow {
          font-size: 10px;
          margin-left: 5px;
        }

        .fixter-header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .fixter-phone {
          color: white;
          font-weight: 500;
          font-size: 14px;
        }

        .fixter-cta-btn {
          background: #fbbf24;
          color: #4a1a5c;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .fixter-cta-btn:hover {
          background: #f59e0b;
          transform: translateY(-1px);
        }

        .fixter-arrow {
          font-size: 12px;
        }

        .fixter-login {
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          transition: color 0.2s;
        }

        .fixter-login:hover {
          color: #fbbf24;
        }

        /* Promotional Banner */
        .fixter-promo-banner {
          background: #dc2626;
          color: white;
          padding: 8px 0;
        }

        .fixter-promo-content {
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
        }

        .fixter-tag-icon {
          font-size: 14px;
        }

        .fixter-promo-text {
          font-size: 14px;
          font-weight: 500;
        }

        /* Hero Section */
        .fixter-hero {
          background: #4a1a5c;
          color: white;
          padding: 60px 0;
          min-height: 600px;
        }

        .fixter-hero-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .fixter-hero-left {
          padding-right: 40px;
        }

        .fixter-hero-title {
          font-size: 48px;
          font-weight: bold;
          color: white;
          margin-bottom: 20px;
          line-height: 1.1;
        }

        .fixter-hero-subtitle {
          font-size: 18px;
          color: white;
          margin-bottom: 30px;
          line-height: 1.4;
        }

        .fixter-hero-cta {
          background: #fbbf24;
          color: #4a1a5c;
          border: none;
          padding: 16px 32px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 40px;
        }

        .fixter-hero-cta:hover {
          background: #f59e0b;
          transform: translateY(-2px);
        }

        .fixter-hero-arrow {
          font-size: 14px;
        }

        .fixter-social-proof {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .fixter-trustpilot {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .fixter-excellent {
          color: white;
          font-weight: 600;
          font-size: 16px;
        }

        .fixter-stars {
          display: flex;
          gap: 2px;
        }

        .fixter-star {
          color: #10b981;
          font-size: 16px;
        }

        .fixter-star-half {
          color: #10b981;
          font-size: 16px;
          opacity: 0.5;
        }

        .fixter-trustpilot-text {
          color: white;
          font-size: 14px;
          margin-left: 5px;
        }

        .fixter-partnership {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .fixter-avec {
          color: white;
          font-size: 14px;
        }

        .fixter-renault-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .fixter-renault-text {
          color: white;
          font-weight: 600;
          font-size: 14px;
          line-height: 1;
        }

        /* Hero Right Visual */
        .fixter-hero-right {
          position: relative;
          height: 500px;
        }

        .fixter-car-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .fixter-car-image {
          position: absolute;
          top: 50px;
          right: 50px;
          z-index: 3;
        }

        .fixter-car-img {
          width: 200px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 8px 20px rgba(0,0,0,0.3));
        }

        .fixter-figures {
          position: absolute;
          bottom: 100px;
          left: 50px;
          z-index: 4;
        }

        .fixter-figure {
          width: 30px;
          height: 50px;
          border-radius: 15px;
          margin-bottom: 10px;
        }

        .fixter-figure-1 {
          background: #1f2937;
        }

        .fixter-figure-2 {
          background: #3b82f6;
        }

        .fixter-badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: #ec4899;
          border: 2px solid #fbbf24;
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          z-index: 5;
        }

        .fixter-checkmark {
          color: #fbbf24;
          font-weight: bold;
          font-size: 16px;
        }

        .fixter-badge-text {
          color: white;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .fixter-background-lines {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 200px;
          z-index: 1;
        }

        .fixter-line {
          position: absolute;
          background: rgba(255,255,255,0.1);
          border-radius: 50px;
        }

        .fixter-line-1 {
          width: 300px;
          height: 4px;
          bottom: 50px;
          left: -50px;
          transform: rotate(-15deg);
        }

        .fixter-line-2 {
          width: 200px;
          height: 3px;
          bottom: 80px;
          left: -30px;
          transform: rotate(-10deg);
        }

        .fixter-line-3 {
          width: 250px;
          height: 2px;
          bottom: 30px;
          left: -40px;
          transform: rotate(-20deg);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .fixter-header-content {
            flex-direction: column;
            gap: 20px;
            padding: 15px 0;
          }

          .fixter-logo-section {
            flex-direction: column;
            gap: 20px;
            width: 100%;
            text-align: center;
          }

          .fixter-nav {
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
          }

          .fixter-header-right {
            flex-direction: column;
            gap: 15px;
            width: 100%;
          }

          .fixter-cta-btn {
            width: 100%;
            justify-content: center;
          }

          .fixter-hero-layout {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }

          .fixter-hero-left {
            padding-right: 0;
          }

          .fixter-hero-title {
            font-size: 36px;
          }

          .fixter-hero-subtitle {
            font-size: 16px;
          }

          .fixter-hero-cta {
            width: 100%;
            justify-content: center;
          }

          .fixter-social-proof {
            flex-direction: column;
            gap: 20px;
            align-items: center;
          }

          .fixter-hero-right {
            height: 300px;
          }

          .fixter-car-image {
            top: 20px;
            right: 20px;
          }

          .fixter-car-img {
            width: 150px;
          }

          .fixter-figures {
            bottom: 60px;
            left: 20px;
          }

          .fixter-figure {
            width: 20px;
            height: 35px;
          }

          .fixter-badge {
            bottom: 10px;
            right: 10px;
            padding: 8px 12px;
          }

          .fixter-badge-text {
            font-size: 10px;
          }

          .fixter-background-lines {
            height: 150px;
          }

          .fixter-line-1 {
            width: 200px;
            bottom: 30px;
            left: -30px;
          }

          .fixter-line-2 {
            width: 150px;
            bottom: 50px;
            left: -20px;
          }

          .fixter-line-3 {
            width: 180px;
            bottom: 20px;
            left: -25px;
          }
        }

        /* How it works */
        .how-it-works {
          padding: 50px 0;
          background: white;
        }

        .how-it-works-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .how-it-works-subtitle {
          font-size: 14px;
          font-weight: 600;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 15px;
        }

        .how-it-works-title {
          font-size: 36px;
          font-weight: bold;
          color: #111827;
          margin: 0;
          line-height: 1.2;
        }

        .steps-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          max-width: 900px;
          margin: 0 auto;
        }

        .step {
          text-align: center;
          flex: 1;
          position: relative;
        }

        .step-icon {
          width: 80px;
          height: 80px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }

        .step-icon-1 {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .step-icon-2 {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
        }

        .step-icon-3 {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .icon-tag, .icon-star, .icon-calendar {
          font-size: 32px;
        }

        .icon-star {
          filter: brightness(0) invert(1);
        }

        .step-connector {
          width: 60px;
          height: 2px;
          background: repeating-linear-gradient(
            to right,
            #8b5cf6 0px,
            #8b5cf6 8px,
            transparent 8px,
            transparent 16px
          );
          position: relative;
          margin: 0 20px;
        }

        .step-connector::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 0;
          right: 0;
          height: 4px;
          background: repeating-linear-gradient(
            to right,
            #8b5cf6 0px,
            #8b5cf6 8px,
            transparent 8px,
            transparent 16px
          );
          border-radius: 2px;
        }

        .step-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #111827;
        }

        .step-description {
          color: #6b7280;
          line-height: 1.5;
          font-size: 14px;
        }

        /* Why book section */
        .why-book {
          padding: 50px 0;
          background: white;
        }

        .why-book-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .why-book-left {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .illustration-container {
          position: relative;
          width: 400px;
          height: 350px;
        }

        .smartphone {
          position: absolute;
          top: 20px;
          left: 20px;
          width: 120px;
          height: 200px;
          background: #1e293b;
          border-radius: 20px;
          z-index: 3;
        }

        .phone-screen {
          position: absolute;
          top: 8px;
          left: 8px;
          right: 8px;
          bottom: 8px;
          background: #3b82f6;
          border-radius: 12px;
          overflow: hidden;
        }

        .map-view {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .route-line {
          position: absolute;
          top: 50%;
          left: 20%;
          right: 20%;
          height: 2px;
          background: #fbbf24;
          border-radius: 1px;
        }

        .location-pin {
          position: absolute;
          top: 30%;
          right: 30%;
          width: 8px;
          height: 8px;
          background: #ec4899;
          border-radius: 50%;
        }

        .car-illustration {
          position: absolute;
          top: 100px;
          left: 80px;
          z-index: 2;
        }

        .car-body {
          width: 80px;
          height: 40px;
          background: #f97316;
          border-radius: 8px 8px 4px 4px;
        }

        .car-wheels {
          position: absolute;
          bottom: -8px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          padding: 0 8px;
        }

        .wheel {
          width: 12px;
          height: 12px;
          background: #374151;
          border-radius: 50%;
        }

        .mechanic-figure {
          position: absolute;
          top: 80px;
          left: 140px;
          z-index: 4;
        }

        .mechanic-body {
          width: 20px;
          height: 40px;
          background: #3b82f6;
          border-radius: 4px;
        }

        .mechanic-head {
          width: 16px;
          height: 16px;
          background: #fdbcb4;
          border-radius: 50%;
          position: absolute;
          top: -8px;
          left: 2px;
        }

        .mechanic-wrench {
          position: absolute;
          top: 10px;
          right: -15px;
          width: 20px;
          height: 4px;
          background: #ec4899;
          border-radius: 2px;
          transform: rotate(45deg);
        }

        .floating-icons {
          position: absolute;
          top: 20px;
          right: 20px;
          z-index: 1;
        }

        .floating-icon {
          width: 40px;
          height: 40px;
          background: #8b5cf6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
          font-size: 20px;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .warning-triangle {
          position: absolute;
          bottom: 20px;
          left: 20px;
          font-size: 24px;
          z-index: 1;
        }

        .location-pin-large {
          position: absolute;
          top: 0;
          left: 0;
          font-size: 32px;
          z-index: 1;
        }

        .why-book-right {
          padding-left: 40px;
        }

        .why-book-header {
          margin-bottom: 40px;
        }

        .why-book-subtitle {
          font-size: 14px;
          font-weight: 600;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 15px;
        }

        .why-book-title {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 15px;
          line-height: 1.2;
        }

        .title-underline {
          width: 60px;
          height: 4px;
          background: #8b5cf6;
          border-radius: 2px;
        }

        .why-book-steps {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .why-step {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

        .why-step-icon {
          width: 50px;
          height: 50px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .why-step-icon .icon-search,
        .why-step-icon .icon-calendar,
        .why-step-icon .icon-check,
        .why-step-icon .icon-car {
          font-size: 24px;
        }

        .why-step-content {
          flex: 1;
        }

        .why-step-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 0;
          margin-top: 1px;
        }

        .why-step-description {
          color: #6b7280;
          line-height: 1.4;
          font-size: 14px;
          margin: 0;
          margin-top: 2px;
        }

        /* Services */
        .services {
          padding: 50px 0;
          background: white;
        }

        .services-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .services-title {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 15px;
        }

        .services-subtitle {
          font-size: 16px;
          color: #6b7280;
          margin: 0;
        }

        .services-cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }

        .service-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }

        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }

        .service-image {
          position: relative;
          height: 200px;
          background: #f8fafc;
          overflow: hidden;
        }

        .service-image-placeholder {
          width: 100%;
          height: 100%;
          position: relative;
          background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
        }

        .mechanic-painting {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 80px;
        }

        .spray-booth {
          position: relative;
          width: 100%;
          height: 100%;
          background: #f1f5f9;
          border-radius: 8px;
        }

        .car-part {
          position: absolute;
          top: 20px;
          left: 20px;
          width: 40px;
          height: 20px;
          background: #ffffff;
          border-radius: 4px;
        }

        .mechanic-figure {
          position: absolute;
          bottom: 10px;
          right: 15px;
        }

        .mechanic-body {
          width: 12px;
          height: 20px;
          background: #94a3b8;
          border-radius: 2px;
        }

        .mechanic-head {
          width: 8px;
          height: 8px;
          background: #fdbcb4;
          border-radius: 50%;
          position: absolute;
          top: -4px;
          left: 2px;
        }

        .spray-gun {
          position: absolute;
          top: 5px;
          right: -8px;
          width: 8px;
          height: 2px;
          background: #374151;
          border-radius: 1px;
        }

        .heart-icon {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 24px;
          height: 24px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #ef4444;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .service-rating {
          position: absolute;
          bottom: 12px;
          left: 12px;
          background: rgba(0,0,0,0.7);
          color: white;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
        }

        .service-name {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 16px 16px 8px;
        }

        .service-price {
          font-size: 14px;
          color: #6b7280;
          margin: 0 16px 12px;
        }

        .price-highlight {
          color: #8b5cf6;
          font-weight: 600;
        }

        .service-details {
          margin: 0 16px 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #6b7280;
        }

        .detail-icon {
          font-size: 12px;
        }

        .service-btn {
          width: calc(100% - 32px);
          margin: 0 16px 16px;
          background: #8b5cf6;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .service-btn:hover {
          background: #7c3aed;
        }

        .view-more-container {
          text-align: center;
        }

        .view-more-btn {
          background: #8b5cf6;
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
        }

        .view-more-btn:hover {
          background: #7c3aed;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }

        /* Cities */
        .cities {
          padding: 50px 0;
          background: white;
        }

        .cities-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .cities-title {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 15px;
        }

        .cities-subtitle {
          font-size: 16px;
          color: #6b7280;
          margin: 0;
        }

        .cities-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }

        .city-card {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }

        .city-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }

        .city-image {
          position: relative;
          height: 200px;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .city-image.paris {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .city-image.marseille {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }

        .city-image.lyon {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        }

        .city-image.toulouse {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
        }

        .city-image.nice {
          background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
        }

        .city-image.nantes {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
        }

        .city-image.lille {
          background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
        }

        .city-image.rennes {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
        }

        .city-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.7));
          padding: 20px 16px 16px;
        }

        .city-name {
          color: white;
          font-weight: 600;
          font-size: 18px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .more-cities-container {
          text-align: center;
        }

        .more-cities-btn {
          background: #8b5cf6;
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
        }

        .more-cities-btn:hover {
          background: #7c3aed;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }

        /* Cars d'Heure Pro */
        .cars-pro {
          padding: 50px 0;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          position: relative;
          overflow: hidden;
        }

        .cars-pro-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .cars-pro-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .cars-pro-left {
          color: white;
          z-index: 2;
        }

        .cars-pro-title {
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .cars-pro-subtitle {
          font-size: 18px;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        .cars-pro-benefits {
          margin-bottom: 40px;
        }

        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 20px;
        }

        .benefit-dot {
          width: 8px;
          height: 8px;
          background: #ef4444;
          border-radius: 50%;
          margin-top: 8px;
          flex-shrink: 0;
        }

        .benefit-text {
          font-size: 16px;
          line-height: 1.5;
          margin: 0;
        }

        .cars-pro-btn {
          background: #ec4899;
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(236, 72, 153, 0.3);
        }

        .cars-pro-btn:hover {
          background: #db2777;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(236, 72, 153, 0.4);
        }

        .cars-pro-right {
          position: relative;
          height: 400px;
        }

        .cars-pro-illustration {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #a855f7 0%, #c084fc 100%);
          border-radius: 20px;
          overflow: hidden;
        }

        .white-curve {
          position: absolute;
          top: 0;
          left: 0;
          width: 200px;
          height: 100%;
          background: white;
          border-radius: 0 50% 50% 0;
          z-index: 1;
        }

        .car-illustration {
          position: absolute;
          bottom: 60px;
          left: 80px;
          z-index: 3;
        }

        .car-body {
          width: 100px;
          height: 50px;
          background: #f97316;
          border-radius: 12px 12px 6px 6px;
          position: relative;
        }

        .car-wheels {
          position: absolute;
          bottom: -8px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          padding: 0 8px;
        }

        .wheel {
          width: 16px;
          height: 16px;
          background: #374151;
          border-radius: 50%;
        }

        .car-headlights {
          position: absolute;
          top: 8px;
          left: 8px;
          right: 8px;
          height: 8px;
          background: white;
          border-radius: 4px;
        }

        .car-windshield {
          position: absolute;
          top: 16px;
          left: 12px;
          right: 12px;
          height: 20px;
          background: #1e40af;
          border-radius: 0 0 8px 8px;
        }

        .mechanic-figure {
          position: absolute;
          top: 80px;
          right: 100px;
          z-index: 4;
        }

        .mechanic-body {
          width: 30px;
          height: 50px;
          background: #a855f7;
          border-radius: 6px;
        }

        .mechanic-head {
          width: 24px;
          height: 24px;
          background: #fdbcb4;
          border-radius: 50%;
          position: absolute;
          top: -12px;
          left: 3px;
        }

        .mechanic-cap {
          width: 28px;
          height: 16px;
          background: #3b82f6;
          border-radius: 14px 14px 0 0;
          position: absolute;
          top: -16px;
          left: 1px;
        }

        .mechanic-beard {
          width: 12px;
          height: 8px;
          background: #374151;
          border-radius: 6px;
          position: absolute;
          bottom: 8px;
          left: 6px;
        }

        .wrench-left {
          position: absolute;
          top: 15px;
          left: -12px;
          width: 16px;
          height: 3px;
          background: #6b7280;
          border-radius: 2px;
          transform: rotate(45deg);
        }

        .wrench-right {
          position: absolute;
          top: 20px;
          right: -12px;
          width: 16px;
          height: 3px;
          background: #6b7280;
          border-radius: 2px;
          transform: rotate(-45deg);
        }

        .gear-large {
          position: absolute;
          top: 60px;
          left: 40px;
          width: 60px;
          height: 60px;
          background: #fbbf24;
          border-radius: 50%;
          z-index: 2;
        }

        .gear-large::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: #f59e0b;
          border-radius: 50%;
        }

        .gear-small {
          position: absolute;
          top: 40px;
          right: 60px;
          width: 40px;
          height: 40px;
          background: #fbbf24;
          border-radius: 50%;
          z-index: 2;
        }

        .gear-small::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: #f59e0b;
          border-radius: 50%;
        }

        .decorative-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .shape-1 {
          position: absolute;
          top: 120px;
          left: 20px;
          width: 40px;
          height: 40px;
          background: #c084fc;
          border-radius: 50% 20% 50% 20%;
          transform: rotate(45deg);
        }

        .shape-2 {
          position: absolute;
          top: 200px;
          right: 30px;
          width: 30px;
          height: 30px;
          background: #a855f7;
          border-radius: 20% 50% 20% 50%;
          transform: rotate(-30deg);
        }

        .shape-3 {
          position: absolute;
          top: 60px;
          right: 20px;
          width: 25px;
          height: 25px;
          background: #c084fc;
          border-radius: 50% 30% 50% 30%;
          transform: rotate(60deg);
        }

        /* Testimonials */
        .testimonials {
          padding: 50px 0;
          background: white;
        }

        .testimonials-title {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
          text-align: center;
          margin-bottom: 50px;
        }

        .testimonial-card {
          position: relative;
          background: white;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
          padding: 40px;
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .testimonial-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          background: #8b5cf6;
          border: none;
          border-radius: 50%;
          color: white;
          font-size: 24px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 2;
        }

        .testimonial-nav:hover {
          background: #7c3aed;
          transform: translateY(-50%) scale(1.1);
        }

        .testimonial-nav-left {
          left: -25px;
        }

        .testimonial-nav-right {
          right: -25px;
        }

        .nav-icon {
          font-weight: bold;
        }

        .testimonial-content {
          display: flex;
          gap: 40px;
          align-items: center;
          width: 100%;
        }

        .testimonial-left {
          flex-shrink: 0;
        }

        .reviewer-card {
          position: relative;
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
          z-index: 2;
        }

        .reviewer-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #8b5cf6;
          border-radius: 16px;
          z-index: -1;
          transform: translate(8px, 8px);
        }

        .reviewer-image {
          margin-bottom: 15px;
        }

        .profile-placeholder {
          width: 80px;
          height: 80px;
          background: #f3f4f6;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .profile-avatar {
          width: 60px;
          height: 60px;
          position: relative;
        }

        .avatar-head {
          width: 30px;
          height: 30px;
          background: #d97706;
          border-radius: 50%;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .avatar-body {
          width: 40px;
          height: 30px;
          background: #fbbf24;
          border-radius: 8px 8px 4px 4px;
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .reviewer-name {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 5px 0;
        }

        .reviewer-date {
          font-size: 14px;
          color: #6b7280;
          margin: 0;
        }

        .testimonial-right {
          flex: 1;
          position: relative;
        }

        .quote-mark {
          position: absolute;
          font-size: 80px;
          color: #c084fc;
          font-weight: bold;
          line-height: 1;
        }

        .quote-open {
          top: -20px;
          left: -10px;
        }

        .quote-close {
          bottom: -20px;
          right: -10px;
        }

        .testimonial-text {
          font-size: 16px;
          line-height: 1.6;
          color: #374151;
          margin: 0;
          padding: 20px 0;
          position: relative;
          z-index: 1;
        }

        .testimonial-pagination {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 30px;
        }

        .pagination-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #d1d5db;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .pagination-dot.active {
          background: #8b5cf6;
        }

        .pagination-dot:hover {
          background: #a855f7;
        }

        /* Footer */
        .footer {
          background: #f8fafc;
          color: #374151;
          padding: 50px 0 20px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 40px;
        }

        .footer-brand {
          max-width: 400px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .logo-icon {
          font-size: 32px;
        }

        .logo-text {
          font-size: 24px;
          font-weight: bold;
        }

        .logo-cars {
          color: #3b82f6;
        }

        .logo-heure {
          color: #ec4899;
        }

        .footer-description {
          color: #6b7280;
          line-height: 1.6;
          font-size: 14px;
        }

        .footer-subtitle {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 20px;
          color: #374151;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-links a {
          color: #6b7280;
          text-decoration: none;
          transition: color 0.2s;
          font-size: 14px;
        }

        .footer-links a:hover {
          color: #8b5cf6;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .contact-item {
          color: #6b7280;
          font-size: 14px;
          margin: 0;
        }

        .footer-divider {
          height: 1px;
          background: #d1d5db;
          margin: 30px 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
        }

        .footer-bottom-left p {
          color: #6b7280;
          font-size: 14px;
          margin: 0;
        }

        .footer-bottom-right {
          display: flex;
          gap: 30px;
        }

        .footer-legal-link {
          color: #6b7280;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }

        .footer-legal-link:hover {
          color: #8b5cf6;
        }

        @media (max-width: 768px) {
          .hero-layout {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          
          .hero-left {
            padding-right: 0;
          }
          
          .hero-title {
            font-size: 32px;
          }
          
          .hero-image-container {
            max-width: 350px;
            height: 300px;
          }
          
          .search-title {
            font-size: 24px;
          }
          
          .search-subtitle {
            font-size: 16px;
          }
          
          .search-bar {
            flex-direction: column;
            gap: 20px;
            padding: 20px;
            flex-wrap: wrap;
          }
          
          .field-separator {
            display: none;
          }
          
          .search-field {
            width: 100%;
          }
          
          .vehicle-selector {
            flex-direction: column;
            gap: 15px;
            flex-wrap: wrap;
          }
          
          .vehicle-selector .search-select {
            min-width: 100%;
          }
          
          .search-btn {
            margin-left: 0;
            width: 100%;
          }
          
          .header-content {
            flex-direction: column;
            gap: 20px;
            padding: 15px 0;
          }
          
          .logo-section {
            width: 100%;
            justify-content: center;
          }
          
          .auth-section {
            flex-direction: column;
            gap: 15px;
            width: 100%;
          }
          
          .login-link, .garage-link {
            text-align: center;
            display: block;
            width: 100%;
          }
          
          .how-it-works-title {
            font-size: 28px;
          }
          
          .steps-container {
            flex-direction: column;
            gap: 40px;
          }
          
          .step-connector {
            width: 2px;
            height: 40px;
            margin: 20px auto;
            background: repeating-linear-gradient(
              to bottom,
              #8b5cf6 0px,
              #8b5cf6 8px,
              transparent 8px,
              transparent 16px
            );
          }
          
          .step-connector::before {
            width: 4px;
            height: 100%;
            background: repeating-linear-gradient(
              to bottom,
              #8b5cf6 0px,
              #8b5cf6 8px,
              transparent 8px,
              transparent 16px
            );
          }
          
          .why-book-layout {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          
          .why-book-right {
            padding-left: 0;
          }
          
          .illustration-container {
            width: 300px;
            height: 250px;
            margin: 0 auto;
          }
          
          .smartphone {
            width: 80px;
            height: 140px;
          }
          
          .car-illustration {
            top: 70px;
            left: 50px;
          }
          
          .car-body {
            width: 60px;
            height: 30px;
          }
          
          .mechanic-figure {
            top: 50px;
            left: 100px;
          }
          
          .mechanic-body {
            width: 15px;
            height: 30px;
          }
          
          .floating-icons {
            top: 10px;
            right: 10px;
          }
          
          .floating-icon {
            width: 30px;
            height: 30px;
            font-size: 16px;
          }
          
          .why-book-title {
            font-size: 24px;
          }
          
          .why-step {
            flex-direction: row;
            text-align: left;
            gap: 15px;
          }
          
          .why-step-icon {
            margin: 0;
          }
          
          .services-cards {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .services-title {
            font-size: 24px;
          }
          
          .service-image {
            height: 150px;
          }
          
          .mechanic-painting {
            width: 80px;
            height: 60px;
          }
          
          .cities-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
          }
          
          .cities-title {
            font-size: 24px;
          }
          
          .city-image {
            height: 150px;
          }
          
          .cars-pro-content {
            grid-template-columns: 1fr;
            gap: 30px;
            text-align: center;
          }
          
          .cars-pro-title {
            font-size: 28px;
          }
          
          .cars-pro-right {
            height: 300px;
          }
          
          .car-illustration {
            bottom: 40px;
            left: 50px;
          }
          
          .car-body {
            width: 80px;
            height: 40px;
          }
          
          .mechanic-figure {
            top: 60px;
            right: 80px;
          }
          
          .mechanic-body {
            width: 25px;
            height: 40px;
          }
          
          .gear-large {
            width: 50px;
            height: 50px;
            top: 50px;
            left: 30px;
          }
          
          .gear-small {
            width: 35px;
            height: 35px;
            top: 30px;
            right: 50px;
          }
          
          .testimonials-title {
            font-size: 24px;
          }
          
          .testimonial-card {
            padding: 30px 20px;
            flex-direction: column;
            gap: 20px;
          }
          
          .testimonial-nav {
            position: static;
            transform: none;
            margin: 0 10px;
          }
          
          .testimonial-nav-left {
            left: auto;
          }
          
          .testimonial-nav-right {
            right: auto;
          }
          
          .testimonial-content {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
          
          .reviewer-card {
            margin: 0 auto;
          }
          
          .quote-mark {
            font-size: 60px;
          }
          
          .quote-open {
            top: -15px;
            left: -5px;
          }
          
          .quote-close {
            bottom: -15px;
            right: -5px;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }
          
          .footer-bottom-right {
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
}