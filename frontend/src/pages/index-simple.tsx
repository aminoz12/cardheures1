import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Recherche pour: ${searchQuery}`);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f9fafb',
      fontFamily: 'system-ui, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem 0'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>
              EspaceAuto
            </h1>
            <nav style={{ display: 'flex', gap: '1rem' }}>
              <a href="/auth/login" style={{ color: '#6b7280', textDecoration: 'none' }}>
                Se connecter
              </a>
              <a href="/auth/register" style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                textDecoration: 'none'
              }}>
                S'inscrire
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        backgroundColor: '#2563eb',
        color: 'white',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Trouvez le garage parfait pour votre voiture
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.9 }}>
            Réservez facilement vos services auto en ligne
          </p>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Rechercher par ville ou service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  color: '#111827'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: 'white',
                  color: '#2563eb',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Rechercher
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Demo Garages */}
      <section style={{ padding: '3rem 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '2rem' }}>
            Garages disponibles
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {/* Demo Garage 1 */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                Garage Auto Plus
              </h4>
              <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>123 Rue de la Paix, Paris</p>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Paris, 75001</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>Services:</h5>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Vidange</span>
                  <span style={{ fontWeight: '500' }}>45€</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Pneumatiques</span>
                  <span style={{ fontWeight: '500' }}>120€</span>
                </div>
              </div>

              <button style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                fontWeight: '500'
              }}>
                Voir les détails
              </button>
            </div>

            {/* Demo Garage 2 */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                Mécanique Express
              </h4>
              <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>456 Avenue des Champs, Lyon</p>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Lyon, 69000</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>Services:</h5>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Diagnostic</span>
                  <span style={{ fontWeight: '500' }}>80€</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Freins</span>
                  <span style={{ fontWeight: '500' }}>150€</span>
                </div>
              </div>

              <button style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                fontWeight: '500'
              }}>
                Voir les détails
              </button>
            </div>

            {/* Demo Garage 3 */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                Auto Service Pro
              </h4>
              <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>789 Boulevard Central, Marseille</p>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Marseille, 13000</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>Services:</h5>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Climatisation</span>
                  <span style={{ fontWeight: '500' }}>90€</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span>Carrosserie</span>
                  <span style={{ fontWeight: '500' }}>200€</span>
                </div>
              </div>

              <button style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                fontWeight: '500'
              }}>
                Voir les détails
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#111827',
        color: 'white',
        padding: '2rem 0',
        textAlign: 'center',
        marginTop: '3rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <p>&copy; 2024 EspaceAuto. Plateforme de réservation de services auto.</p>
        </div>
      </footer>
    </div>
  );
}


