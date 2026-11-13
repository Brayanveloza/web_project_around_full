import { rateLimit } from "express-rate-limit";

// Inicio de sesión: tope bajo, es el blanco de los intentos de adivinar contraseñas
export const signinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    message: "Demasiados intentos de inicio de sesión, inténtalo más tarde",
  },
});

// Registro: ventana más larga y tope más bajo, crear cuentas no se hace seguido
export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  limit: 50,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    message: "Demasiados registros desde esta conexión, inténtalo más tarde",
  },
});