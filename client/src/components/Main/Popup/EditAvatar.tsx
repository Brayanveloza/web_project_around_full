import { useContext } from "react";
import CurrentUserContext from "../../../contexts/CurrentUserContext";
import { useFormValidation } from "../../../hooks/useFormValidation";

function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useFormValidation({
    avatar: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isValid) return;

    handleUpdateAvatar({ avatar: values.avatar.trim() });
  };

  return (
    <form
      className="popup__form"
      id="edit-avatar-form"
      name="edit-avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          id="avatar"
          className={`popup__input popup__input_type_avatar ${
            errors.avatar ? "popup__input_type_error" : ""
          }`}
          name="avatar"
          placeholder="Enlace de la imagen"
          required
          type="url"
          value={values.avatar}
          onChange={handleChange}
        />
        <span
          className={`popup__input-error ${errors.avatar ? "popup__input-error_active" : ""}`}
          id="avatar-error"
        >
          {errors.avatar}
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

export default EditAvatar;