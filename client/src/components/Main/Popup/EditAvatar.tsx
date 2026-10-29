import { useContext, useRef } from "react";
import CurrentUserContext from "../../../contexts/CurrentUserContext";

function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);

  const avatarRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (
    event: React.SubmitEvent<HTMLFormElement>
  ): void => {
    event.preventDefault();

    if (avatarRef.current) {
      handleUpdateAvatar({
        avatar: avatarRef.current.value,
      });
    }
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
          className="popup__input popup__input_type_avatar"
          name="avatar"
          placeholder="Enlace de la imagen"
          required
          type="url"
          ref={avatarRef}
        />
        <span className="popup__error" id="avatar-error"></span>
      </label>

      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}

export default EditAvatar;