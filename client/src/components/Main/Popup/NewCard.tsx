import { useContext } from "react";
import CurrentUserContext from "../../../contexts/CurrentUserContext";
import type { CardFormData } from "../../../types/types.ts";
import { useFormValidation } from "../../../hooks/useFormValidation";

function NewCard(): React.JSX.Element {
  const { handleAddPlaceSubmit } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useFormValidation({
    name: "",
    link: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isValid) return;

    const data: CardFormData = {
      name: values.name.trim(),
      link: values.link.trim(),
    };

    handleAddPlaceSubmit(data);
  };

  return (
    <form
      className="popup__form"
      id="new-card-form"
      name="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          id="card-name"
          className={`popup__input popup__input_type_card-name ${
            errors.name ? "popup__input_type_error" : ""
          }`}
          name="name"
          placeholder="Título"
          minLength={2}
          maxLength={30}
          required
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        <span
          className={`popup__input-error ${errors.name ? "popup__input-error_active" : ""}`}
          id="card-name-error"
        >
          {errors.name}
        </span>
      </label>

      <label className="popup__field">
        <input
          id="card-url"
          className={`popup__input popup__input_type_url ${
            errors.link ? "popup__input_type_error" : ""
          }`}
          name="link"
          placeholder="Enlace de la imagen"
          required
          type="url"
          value={values.link}
          onChange={handleChange}
        />
        <span
          className={`popup__input-error ${errors.link ? "popup__input-error_active" : ""}`}
          id="card-url-error"
        >
          {errors.link}
        </span>
      </label>

      <button
        className={`button popup__button ${
          !isValid ? "popup__button_disabled" : ""
        }`}
        type="submit"
        disabled={!isValid}
      >
        Crear
      </button>
    </form>
  );
}

export default NewCard;