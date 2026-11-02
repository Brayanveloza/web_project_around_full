import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  isLoggedIn: boolean;
  isCheckingAuth: boolean;
  anonymous?: boolean;
  children: React.ReactElement;
}

function ProtectedRoute({
  isLoggedIn,
  isCheckingAuth,
  anonymous = false,
  children,
}: ProtectedRouteProps): React.ReactElement | null {
  // Mientras se verifica el token no sabemos si hay sesión: no redirigimos.
  if (isCheckingAuth) {
    return null;
  }

  if (anonymous && isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  if (!anonymous && !isLoggedIn) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

export default ProtectedRoute;