import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";
import { auth } from "./middleware/auth.js";
import { createUser, login } from "./controllers/users.js";
import { signinLimiter, signupLimiter } from "./middleware/rate-limiters.js";

const { MONGODB_URI, CLIENT_ORIGIN } = process.env;
const PORT = Number(process.env.PORT) || 3001;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI no está definido");
}

const app = express();

// Detrás del proxy de la plataforma: así los limitadores ven la IP real
app.set("trust proxy", 1);

mongoose
  .connect(MONGODB_URI, { maxPoolSize: 10 })
  .then(() => console.warn("Conectado a MongoDB"))
  .catch((err) => console.error("Error al conectar a MongoDB:", err));

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// Estado del servicio: responde siempre lo mismo, sin base de datos ni token
app.get("/health", (_req, res) => {
  res.send({ status: "ok" });
});

// Rutas abiertas: entregan el token, no pueden estar protegidas.
// Cada una lleva su propio limitador.
app.post("/signup", signupLimiter, createUser);
app.post("/signin", signinLimiter, login);

// Todo lo que viene después requiere token
app.use(auth);

app.use(routes);

app.use((_req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.warn(`Servidor escuchando en el puerto ${PORT}`);
});