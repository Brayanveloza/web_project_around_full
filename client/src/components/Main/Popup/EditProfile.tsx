import { useContext } from "react";
import CurrentUserContext from "../../../contexts/CurrentUserContext";
import { useFormValidation } from "../../../hooks/useFormValidation";

function EditProfile(): React.JSX.Element {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  // Los datos actuales ya son válidos, así que el botón empieza habilitado
  const { values, errors, isValid, handleChange } = useFormValidation(
    {
      name: currentUser?.name || "",
      description: currentUser?.about || "",
    },
    true,
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isValid) return;

    handleUpdateUser({
      name: values.name.trim(),
      about: values.description.trim(),
    });
  };

  return (
    <form
      className="popup__form"
      id="edit-profile-form"
      name="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          id="profile-name"
          className={`popup__input popup__input_type_name ${
            errors.name ? "popup__input_type_error" : ""
          }`}
          name="name"
          placeholder="Nombre"
          minLength={2}
          maxLength={30}
          required
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        <span
          className={`popup__input-error ${errors.name ? "popup__input-error_active" : ""}`}
          id="profile-name-error"
        >
          {errors.name}
        </span>
      </label>

      <label className="popup__field">
        <input
          id="profile-description"
          className={`popup__input popup__input_type_description ${
            errors.description ? "popup__input_type_error" : ""
          }`}
          name="description"
          placeholder="Acerca de mí"
          minLength={2}
          maxLength={30}
          required
          type="text"
          value={values.description}
          onChange={handleChange}
        />
        <span
          className={`popup__input-error ${
            errors.description ? "popup__input-error_active" : ""
          }`}
          id="profile-description-error"
        >
          {errors.description}
        </span>
      </label>

      <button
        className={`button popup__button ${
          !isValid ? "popup__button_disabled" : ""
        }`}
        type="submit"
        disabled={!isValid}
      >
        Guardar
      </button>
    </form>
  );
}

export default EditProfile;