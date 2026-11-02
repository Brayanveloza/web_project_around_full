import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";

interface HeaderProps {
  isLoggedIn: boolean;
  email?: string;
  onSignOut: () => void;
}

function Header({ isLoggedIn, email, onSignOut }: HeaderProps): React.JSX.Element {
  const location = useLocation();

  return (
    <header className="header page__section">
      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src={logo}
      />

      <nav className="header__nav">
        {isLoggedIn ? (
          <>
            <span className="header__email">{email}</span>
            <button
              type="button"
              className="header__link header__button"
              onClick={onSignOut}
            >
              Cerrar sesión
            </button>
          </>
        ) : location.pathname === "/signin" ? (
          <Link to="/signup" className="header__link">
            Regístrate
          </Link>
        ) : (
          <Link to="/signin" className="header__link">
            Iniciar sesión
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;