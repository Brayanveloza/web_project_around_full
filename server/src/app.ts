import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";

const PORT = 3001;
const app = express();

mongoose
  .connect("mongodb://127.0.0.1:27017/aroundb")
  .then(() => console.warn("Conectado a MongoDB"))
  .catch((err) => console.error("Error al conectar a MongoDB:", err));

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use((req, _res, next) => {
  req.user = {
    _id: "6ad917906fb7e39ece235778",
  };

  next();
});

app.use(routes);

app.use((_req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.warn(`Servidor escuchando en el puerto ${PORT}`);
});