import { useContext, useState } from "react";
import type { CardData, PopupConfig } from "../../types/types.ts";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import ImagePopup from "./Popup/ImagePopup";
import Popup from "./Popup/Popup";
import NewCard from "./Popup/NewCard";
import EditProfile from "./Popup/EditProfile";
import EditAvatar from "./Popup/EditAvatar";
import Card from "./Card/Card.tsx";

interface MainProps {
  cards: CardData[];
  handleOpenPopup: (popupConfig: PopupConfig) => void;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
  handleCardLike: (card: CardData) => void;
  handleCardDelete: (card: CardData) => void;
}

function Main({
  cards,
  handleOpenPopup,
  handleClosePopup,
  popup,
  handleCardLike,
  handleCardDelete,
}: MainProps): React.JSX.Element {
  const { currentUser } = useContext(CurrentUserContext);

  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  const handleCloseAllPopups = (): void => {
    handleClosePopup();
    setSelectedCard(null);
  };

  const newCardPopup: PopupConfig = {
    title: "Nuevo lugar",
    children: <NewCard />,
  };

  const editProfilePopup: PopupConfig = {
    title: "Editar perfil",
    children: <EditProfile />,
  };

  const editAvatarPopup: PopupConfig = {
    title: "Editar avatar",
    children: <EditAvatar />,
  };

  return (
    <main className="content">
      {/* Perfil */}
      <section className="profile page__section">
        <div className="profile__image-container">
          <img
            className="profile__image"
            alt={currentUser?.name}
            src={currentUser?.avatar}
          />

          <button
            className="profile__image-button"
            type="button"
            aria-label="Editar avatar"
            onClick={() => handleOpenPopup(editAvatarPopup)}
          ></button>
        </div>

        <div className="profile__info">
          <h1 className="profile__title">{currentUser?.name}</h1>

          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfilePopup)}
          ></button>

          <p className="profile__description">
            {currentUser?.about}
          </p>
        </div>

        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(newCardPopup)}
        ></button>
      </section>

      {/* Lista de tarjetas */}
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onImageClick={setSelectedCard}
              onCardLike={handleCardLike}
              onCardDelete={handleCardDelete}
            />
          ))}
        </ul>
      </section>

      {/* Popup dinámico */}
      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title}
          isOpen={popup !== null}
        >
          {popup.children}
        </Popup>
      )}

      {/* ImagePopup */}
      {selectedCard && (
        <ImagePopup
          card={selectedCard}
          onClose={handleCloseAllPopups}
        />
      )}
    </main>
  );
}

export default Main;