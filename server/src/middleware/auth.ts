import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const unauthorized = (message: string) =>
  Object.assign(new Error(message), { statusCode: 401 });

export const auth = (req: Request, _res: Response, next: NextFunction) => {
  const { authorization } = req.headers;

  // Formato esperado: "Bearer <token>"
  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw unauthorized("Se requiere autorización");
  }

  const token = authorization.replace("Bearer ", "");

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET no está definido");
  }

  let payload;
  try {
    payload = jwt.verify(token, secret);
  } catch {
    // Token mal formado, inválido o expirado: 401, no 500
    throw unauthorized("Token inválido o expirado");
  }

  // verify puede devolver un string; nosotros firmamos un objeto con _id
  if (typeof payload === "string" || typeof payload._id !== "string") {
    throw unauthorized("Token inválido o expirado");
  }

  req.user = { _id: payload._id };
  next();
};