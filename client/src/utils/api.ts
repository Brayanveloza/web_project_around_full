import type {
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types/types";

interface ApiOptions {
  baseUrl: string;
}

export class Api {
  private _baseUrl: string;

  constructor(options: ApiOptions) {
    this._baseUrl = options.baseUrl;
  }

  private _getHeaders(): Record<string, string> {
    const token = localStorage.getItem("jwt");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  private async _checkResponse<T>(res: Response): Promise<T> {
    if (res.ok) {
      return await res.json();
    }

    throw new Error(`Error: ${res.status}`);
  }

  public async getUserInfo(): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      headers: this._getHeaders(),
    });

    return this._checkResponse<UserData>(res);
  }

  public async getInitialCards(): Promise<CardData[]> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      headers: this._getHeaders(),
    });

    return this._checkResponse<CardData[]>(res);
  }

  public async updateUserInfo(data: UserFormData): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify(data),
    });

    return this._checkResponse<UserData>(res);
  }

  public async addCard(data: CardFormData): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._getHeaders(),
      body: JSON.stringify(data),
    });

    return this._checkResponse<CardData>(res);
  }

  public async deleteCard(cardId: string): Promise<void> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._getHeaders(),
    });

    await this._checkResponse(res);
  }

  public async likeCard(cardId: string): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "PUT",
      headers: this._getHeaders(),
    });

    return this._checkResponse<CardData>(res);
  }

  public async unlikeCard(cardId: string): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this._getHeaders(),
    });

    return this._checkResponse<CardData>(res);
  }

  public async updateAvatar(avatar: string): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify({ avatar }),
    });

    return this._checkResponse<UserData>(res);
  }
}

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const api = new Api({ baseUrl: API_URL });

export default api;