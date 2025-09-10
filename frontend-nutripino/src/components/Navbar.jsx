import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🥗 Nutripino
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Inicio
          </Link>
          
          {user ? (
            <div className="navbar-user">
              <span className="navbar-welcome">
                Hola, {user.nombre || user.usuario}!
              </span>
              <button onClick={onLogout} className="navbar-logout">
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="navbar-link">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="navbar-link navbar-link-primary">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
