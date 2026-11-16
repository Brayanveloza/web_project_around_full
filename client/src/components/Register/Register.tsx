import { Link } from "react-router-dom";
import { useFormValidation } from "../../hooks/useFormValidation";

interface RegisterProps {
  onRegister: (email: string, password: string) => void;
}

function Register({ onRegister }: RegisterProps): React.JSX.Element {
  const { values, errors, isValid, handleChange } = useFormValidation({
    email: "",
    password: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isValid) return;
    onRegister(values.email.trim(), values.password);
  };

  return (
    <main className="auth">
      <h2 className="auth__title">Regístrate</h2>

      <form
        className="auth__form"
        name="register-form"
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
          minLength={8}
          value={values.password}
          onChange={handleChange}
        />
        <span className="popup__input-error">{errors.password}</span>

        <button className="auth__button" type="submit" disabled={!isValid}>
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