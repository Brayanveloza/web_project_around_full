import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import api from "./utils/api";
import CurrentUserContext from "./contexts/CurrentUserContext";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import InfoTooltip from "./components/InfoTooltip/InfoTooltip";
import * as auth from "./utils/auth";
import type {
  UserData,
  CardData,
  PopupConfig,
  UserFormData,
  CardFormData,
} from "./types/types";

function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(
    () => localStorage.getItem("jwt") !== null
  );
  const [isTooltipOpen, setIsTooltipOpen] = useState<boolean>(false);
  const [isTooltipSuccess, setIsTooltipSuccess] = useState<boolean>(false);
  const [tooltipMessage, setTooltipMessage] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const navigate = useNavigate();

  // Al arrancar: verificar si hay un token guardado y si sigue siendo válido
useEffect(() => {
  const token = localStorage.getItem("jwt");

  if (!token) return;

  (async () => {
    try {
      const { data } = await auth.checkToken(token);
      setUserEmail(data.email);
      setIsLoggedIn(true);
    } catch (error) {
      console.error(error);
      localStorage.removeItem("jwt");
    } finally {
      setIsCheckingAuth(false);
    }
  })();
}, []);

  // Cargar usuario y tarjetas solo cuando hay sesión
  useEffect(() => {
    if (!isLoggedIn) return;

    (async () => {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards(),
        ]);

        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [isLoggedIn]);

  function handleOpenPopup(popup: PopupConfig) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  const handleUpdateUser = async (data: UserFormData): Promise<void> => {
    try {
      const updatedUser = await api.updateUserInfo(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateAvatar = async (data: { avatar: string }): Promise<void> => {
    try {
      const updatedUser = await api.updateAvatar(data.avatar);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddPlaceSubmit = async (data: CardFormData): Promise<void> => {
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCardLike = async (card: CardData): Promise<void> => {
    const isLiked = card.isLiked;

    try {
      const apiCall = isLiked
        ? api.unlikeCard(card._id)
        : api.likeCard(card._id);

      const newCard = await apiCall;

      setCards((state) =>
        state.map((c) => (c._id === card._id ? newCard : c))
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleCardDelete = async (card: CardData): Promise<void> => {
    try {
      await api.deleteCard(card._id);
      setCards((state) => state.filter((c) => c._id !== card._id));
    } catch (error) {
      console.error(error);
    }
  };

  const showTooltip = (success: boolean, message: string): void => {
    setIsTooltipSuccess(success);
    setTooltipMessage(message);
    setIsTooltipOpen(true);
  };

  const handleRegister = async (
    email: string,
    password: string
  ): Promise<void> => {
    try {
      await auth.register(email, password);
      showTooltip(true, "¡Correcto! Ya estás registrado.");
      navigate("/signin");
    } catch (error) {
      console.error(error);
      showTooltip(false, "Uy, algo salió mal. Por favor, inténtalo de nuevo.");
    }
  };

  const handleLogin = async (
    email: string,
    password: string
  ): Promise<void> => {
    try {
      const { token } = await auth.authorize(email, password);
      localStorage.setItem("jwt", token);

      const { data } = await auth.checkToken(token);
      setUserEmail(data.email);
      setIsLoggedIn(true);
      navigate("/");
    } catch (error) {
      console.error(error);
      showTooltip(
        false,
        "Uy, algo salió mal. Revisa tus datos e inténtalo de nuevo."
      );
    }
  };

  const handleSignOut = (): void => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setUserEmail("");
    setCurrentUser(null);
    setCards([]);
    navigate("/signin");
  };

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <div className="page__content">
        <Header
          isLoggedIn={isLoggedIn}
          email={userEmail}
          onSignOut={handleSignOut}
        />

        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isCheckingAuth={isCheckingAuth}
              >
                <Main
                  cards={cards}
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  popup={popup}
                  handleCardLike={handleCardLike}
                  handleCardDelete={handleCardDelete}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <ProtectedRoute
                anonymous
                isLoggedIn={isLoggedIn}
                isCheckingAuth={isCheckingAuth}
              >
                <Login onLogin={handleLogin} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <ProtectedRoute
                anonymous
                isLoggedIn={isLoggedIn}
                isCheckingAuth={isCheckingAuth}
              >
                <Register onRegister={handleRegister} />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              isCheckingAuth ? null : (
                <Navigate to={isLoggedIn ? "/" : "/signin"} replace />
              )
            }
          />
        </Routes>

        <InfoTooltip
          isOpen={isTooltipOpen}
          isSuccess={isTooltipSuccess}
          message={tooltipMessage}
          onClose={() => setIsTooltipOpen(false)}
        />

        <Footer />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;