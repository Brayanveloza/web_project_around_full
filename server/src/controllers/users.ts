import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

interface UserFields {
  _id: { toString(): string };
  email: string;
  name: string;
  about: string;
  avatar: string;
}

// Solo salen campos nombrados, nunca el documento entero (el hash se queda dentro).
// El correo solo se incluye si quien pide es el dueño de la cuenta.
const serializeUser = (user: UserFields, viewerId?: string) => {
  const publicFields = {
    _id: user._id,
    name: user.name,
    about: user.about,
    avatar: user.avatar,
  };

  if (user._id.toString() === viewerId) {
    return { ...publicFields, email: user.email };
  }

  return publicFields;
};

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});

  res.send(users.map((user) => serializeUser(user, req.user?._id)));
};

export const getUserById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw Object.assign(new Error("No se encontró ningún usuario con ese id"), {
      statusCode: 404,
    });
  }

  res.send(serializeUser(user, req.user?._id));
};

export const createUser = async (req: Request, res: Response) => {
  const { name, about, avatar, email, password } = req.body;

  // 1. Campos obligatorios, antes de tocar la base
  if (!email || !password) {
    throw Object.assign(
      new Error("El correo y la contraseña son obligatorios"),
      { statusCode: 400 },
    );
  }

  // 2. Tipo y longitud, sobre los valores tal como llegaron
  if (typeof email !== "string" || typeof password !== "string") {
    throw Object.assign(
      new Error("El correo y la contraseña deben ser texto"),
      { statusCode: 400 },
    );
  }

  if (password.length < 8) {
    throw Object.assign(
      new Error("La contraseña debe tener al menos 8 caracteres"),
      { statusCode: 400 },
    );
  }

  // 3. Hash antes de guardar
  const hash = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({
      name,
      about,
      avatar,
      email,
      password: hash,
    });

    // 4. Solo los campos que pueden salir, nunca el hash
    res.status(201).send({
      _id: user._id,
      email: user.email,
      name: user.name,
      about: user.about,
      avatar: user.avatar,
    });
  } catch (err) {
    // Correo repetido: MongoDB rechaza con el código 11000
    if ((err as { code?: number }).code === 11000) {
      throw Object.assign(new Error("Ya existe una cuenta con ese correo"), {
        statusCode: 409,
      });
    }
    // Cualquier otro error sigue su camino al manejador central
    throw err;
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw Object.assign(
      new Error("El correo y la contraseña son obligatorios"),
      { statusCode: 400 },
    );
  }

  // Mismo mensaje y mismo código para "correo no existe" y "contraseña mala"
  const invalidCredentials = () =>
    Object.assign(new Error("Correo o contraseña incorrectos"), {
      statusCode: 401,
    });

  if (typeof email !== "string" || typeof password !== "string") {
    throw invalidCredentials();
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw invalidCredentials();
  }

  const matches = await bcrypt.compare(password, user.password);
  if (!matches) {
    throw invalidCredentials();
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET no está definido");
  }

  const token = jwt.sign({ _id: user._id.toString() }, secret, {
    expiresIn: "7d",
  });

  res.send({
    token,
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
      about: user.about,
      avatar: user.avatar,
    },
  });
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);

  if (!user) {
    throw Object.assign(new Error("No se encontró ningún usuario con ese id"), {
      statusCode: 404,
    });
  }

  res.send(serializeUser(user, req.user?._id));
};

export const updateProfile = async (req: Request, res: Response) => {
  const { name, about } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { name, about },
    { new: true, runValidators: true },
  );

  if (!user) {
    throw Object.assign(new Error("No se encontró ningún usuario con ese id"), {
      statusCode: 404,
    });
  }

  res.send(serializeUser(user, req.user?._id));
};

export const updateAvatar = async (req: Request, res: Response) => {
  const { avatar } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { avatar },
    { new: true, runValidators: true },
  );

  if (!user) {
    throw Object.assign(new Error("No se encontró ningún usuario con ese id"), {
      statusCode: 404,
    });
  }

  res.send(serializeUser(user, req.user?._id));
};