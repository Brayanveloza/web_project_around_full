import { useContext } from "react";
import type { CardData } from "../../../types/types.ts";
import CurrentUserContext from "../../../contexts/CurrentUserContext";

type CardProps = {
  card: CardData;
  onImageClick: (card: CardData) => void;
  onCardLike: (card: CardData) => void;
  onCardDelete: (card: CardData) => void;
};

export default function Card({
  card,
  onImageClick,
  onCardLike,
  onCardDelete,
}: CardProps): React.JSX.Element {
  const { currentUser } = useContext(CurrentUserContext);

  const { name, link, isLiked } = card;

  const isOwner = currentUser?._id === card.owner;

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => onImageClick(card)}
      />

      {isOwner && (
        <button
          aria-label="Delete card"
          className="card__delete-button"
          type="button"
          onClick={() => onCardDelete(card)}
        />
      )}

      <div className="card__description">
        <h2 className="card__title">{name}</h2>

        <button
          aria-label="Like card"
          type="button"
          className={`card__like-button ${
            isLiked ? "card__like-button_is-active" : ""
          }`}
          onClick={() => onCardLike(card)}
        />
      </div>
    </li>
  );
}