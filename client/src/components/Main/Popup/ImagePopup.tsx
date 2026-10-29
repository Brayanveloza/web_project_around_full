import type { CardData } from "../../../types/types";
import Popup from "./Popup";

interface ImagePopupProps {
  card: CardData;
  onClose: () => void;
}

function ImagePopup({
  card,
  onClose,
}: ImagePopupProps): React.JSX.Element {
  return (
    <Popup
      onClose={onClose}
      isOpen={true}
    >
      <img
        className="popup__image"
        src={card.link}
        alt={card.name}
      />
    </Popup>
  );
}

export default ImagePopup;