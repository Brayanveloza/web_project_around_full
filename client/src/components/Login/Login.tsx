import { Link } from "react-router-dom";
import { useFormValidation } from "../../hooks/useFormValidation";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
}

function Login({ onLogin }: LoginProps): React.JSX.Element {
  const { values, errors, isValid, handleChange } = useFormValidation({
    email: "",
    password: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isValid) return;
    onLogin(values.email.trim(), values.password);
  };

  return (
    <main className="auth">
      <h2 className="auth__title">Inicia sesión</h2>

      <form
        className="auth__form"
        name="login-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          className={`auth__input ${errors.email ? "auth__input_type_error" : ""}`}
          name="email"
          type="email"
          placeholder="Correo electrónico"
          required
          value={values.email}
          onChange={handleChange}
        />
        <span className="popup__input-error">{errors.email}</span>

        <input
          className={`auth__input ${errors.password ? "auth__input_type_error" : ""}`}
          name="password"
          type="password"
          placeholder="Contraseña"
          required
          value={values.password}
          onChange={handleChange}
        />
        <span className="popup__input-error">{errors.password}</span>

        <button className="auth__button" type="submit" disabled={!isValid}>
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