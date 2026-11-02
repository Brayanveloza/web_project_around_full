import { useState } from "react";
import { Link } from "react-router-dom";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
}

function Login({ onLogin }: LoginProps): React.JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onLogin(email, password);
  };

  return (
    <main className="auth">
      <h2 className="auth__title">Inicia sesión</h2>

      <form className="auth__form" name="login-form" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          name="email"
          type="email"
          placeholder="Correo electrónico"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          className="auth__input"
          name="password"
          type="password"
          placeholder="Contraseña"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className="auth__button" type="submit">
          Inicia sesión
        </button>
      </form>

      <p className="auth__text">
        ¿Aún no eres miembro?{" "}
        <Link to="/signup" className="auth__link">
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}

export default Login;