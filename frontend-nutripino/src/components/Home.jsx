import { useState, useEffect } from 'react';
import { userService } from '../services/api';
import './Home.css';

const Home = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    if (!user) return;
    
    setLoading(true);
    setError('');
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.error || 'Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadUsers();
    }
  }, [user]);

  return (
    <div className="home">
      <div className="home-container">
        <header className="home-header">
          <h1>Bienvenido a Nutripino</h1>
          <p>Tu plataforma de nutrición y bienestar</p>
        </header>

        {!user ? (
          <div className="home-guest">
            <div className="home-card">
              <h2>¿Qué es Nutripino?</h2>
              <p>
                Nutripino es una plataforma integral de nutrición que te ayuda a 
                mantener un estilo de vida saludable. Conecta con guías nutricionales 
                certificados y accede a planes personalizados.
              </p>
              <div className="home-features">
                <div className="feature">
                  <span className="feature-icon">🍎</span>
                  <h3>Planes Nutricionales</h3>
                  <p>Diseñados por expertos en nutrición</p>
                </div>
                <div className="feature">
                  <span className="feature-icon">👨‍⚕️</span>
                  <h3>Guías Certificados</h3>
                  <p>Profesionales especializados en nutrición</p>
                </div>
                <div className="feature">
                  <span className="feature-icon">📊</span>
                  <h3>Seguimiento Personal</h3>
                  <p>Monitorea tu progreso día a día</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="home-dashboard">
            <div className="dashboard-header">
              <h2>Panel de Usuario</h2>
              <p>Gestiona tu información y conecta con otros usuarios</p>
            </div>

            <div className="dashboard-content">
              <div className="user-info">
                <h3>Tu Información</h3>
                <div className="user-details">
                  <p><strong>Nombre:</strong> {user.nombre}</p>
                  <p><strong>Usuario:</strong> {user.usuario}</p>
                  <p><strong>Email:</strong> {user.correo}</p>
                  <p><strong>Perfil:</strong> {user.perfil}</p>
                </div>
              </div>

              <div className="users-section">
                <div className="section-header">
                  <h3>Usuarios Registrados</h3>
                  <button onClick={loadUsers} className="refresh-btn" disabled={loading}>
                    {loading ? 'Cargando...' : 'Actualizar'}
                  </button>
                </div>

                {error && (
                  <div className="error-message">
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="loading">Cargando usuarios...</div>
                ) : (
                  <div className="users-grid">
                    {users.map((userItem) => (
                      <div key={userItem.id} className="user-card">
                        <div className="user-avatar">
                          {userItem.foto ? (
                            <img src={userItem.foto} alt={userItem.nombre} />
                          ) : (
                            <span>{userItem.nombre.charAt(0).toUpperCase()}</span>
                          )}
                        </div>
                        <div className="user-info">
                          <h4>{userItem.nombre}</h4>
                          <p>@{userItem.usuario}</p>
                          <p className="user-email">{userItem.correo}</p>
                          <span className={`user-role user-role-${userItem.perfil.toLowerCase()}`}>
                            {userItem.perfil}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
