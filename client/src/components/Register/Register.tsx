import { useState } from "react";
import { Link } from "react-router-dom";

interface RegisterProps {
  onRegister: (email: string, password: string) => void;
}

function Register({ onRegister }: RegisterProps): React.JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onRegister(email, password);
  };

  return (
    <main className="auth">
      <h2 className="auth__title">Regístrate</h2>

      <form className="auth__form" name="register-form" onSubmit={handleSubmit}>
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
          Regístrate
        </button>
      </form>

      <p className="auth__text">
        ¿Ya eres miembro?{" "}
        <Link to="/signin" className="auth__link">
          Inicia sesión aquí
        </Link>
      </p>
    </main>
  );
}

export default Register;