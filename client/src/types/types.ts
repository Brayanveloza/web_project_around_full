import type { ReactNode } from "react";

export type PopupConfig = {
  title?: string;
  children: ReactNode;
};

export interface UserData {
  _id: string;
  email: string;
  name: string;
  about: string;
  avatar: string;
}

export interface UserFormData {
  name: string;
  about: string;
}

export interface CardFormData {
  name: string;
  link: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: UserFormData) => void;
  handleUpdateAvatar: (data: { avatar: string }) => void;
  handleAddPlaceSubmit: (data: CardFormData) => void;
}