import Popup from "../Main/Popup/Popup";

interface InfoTooltipProps {
  isOpen: boolean;
  isSuccess: boolean;
  message: string;
  onClose: () => void;
}

function InfoTooltip({
  isOpen,
  isSuccess,
  message,
  onClose,
}: InfoTooltipProps): React.JSX.Element {
  const color = isSuccess ? "#2ecc71" : "#ff0000";

  return (
    <Popup isOpen={isOpen} onClose={onClose}>
      <div className="tooltip">
        <svg
          className="tooltip__icon"
          viewBox="0 0 120 120"
          fill="none"
          stroke={color}
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="58" strokeWidth="3" />
          {isSuccess ? (
            <path
              d="M36 62 L54 80 L86 42"
              strokeWidth="8"
              strokeLinecap="square"
            />
          ) : (
            <>
              <path d="M40 40 L80 80" strokeWidth="8" />
              <path d="M80 40 L40 80" strokeWidth="8" />
            </>
          )}
        </svg>

        <p className="tooltip__message">{message}</p>
      </div>
    </Popup>
  );
}

export default InfoTooltip;