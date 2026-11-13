import type { Request, Response } from "express";
import type { HydratedDocument } from "mongoose";
import Card, { type ICard } from "../models/card.js";

// Convierte la tarjeta a objeto plano y le agrega el campo isLiked
const withIsLiked = (card: HydratedDocument<ICard>, userId?: string) => ({
  ...card.toObject(),
  isLiked: card.likes.some((id) => id.toString() === userId),
});

// Primero comprueba que la tarjeta exista (404) y solo después de quién es (403)
const getOwnedCard = async (cardId: string, userId?: string) => {
  const card = await Card.findById(cardId);

  if (!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), {
      statusCode: 404,
    });
  }

  if (card.owner.toString() !== userId) {
    throw Object.assign(new Error("No tienes permiso sobre esta tarjeta"), {
      statusCode: 403,
    });
  }

  return card;
};

export const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({ owner: req.user?._id }).sort({
    createdAt: -1,
  });

  res.send(cards.map((card) => withIsLiked(card, req.user?._id)));
};

export const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body;

  const card = await Card.create({ name, link, owner: req.user?._id });

  res.status(201).send(withIsLiked(card, req.user?._id));
};

export const deleteCard = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const card = await getOwnedCard(req.params.id, req.user?._id);

  await card.deleteOne();

  res.send(card);
};

export const likeCard = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  await getOwnedCard(req.params.id, req.user?._id);

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: req.user?._id } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), {
      statusCode: 404,
    });
  }

  res.send(withIsLiked(card, req.user?._id));
};

export const dislikeCard = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  await getOwnedCard(req.params.id, req.user?._id);

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: req.user?._id } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), {
      statusCode: 404,
    });
  }

  res.send(withIsLiked(card, req.user?._id));
};