import type {
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types/types";

interface ApiOptions {
  baseUrl: string;
  headers: {
    "Content-Type": string;
  };
}

export class Api {
  private _baseUrl: string;
  private _headers: ApiOptions["headers"];

  constructor(options: ApiOptions) {
    this._baseUrl = options.baseUrl;
    this._headers = options.headers;
  }

  private async _checkResponse<T>(res: Response): Promise<T> {
    if (res.ok) {
      return await res.json();
    }

    throw new Error(`Error: ${res.status}`);
  }

  public async getUserInfo(): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      headers: this._headers,
    });

    return this._checkResponse<UserData>(res);
  }

  public async getInitialCards(): Promise<CardData[]> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      headers: this._headers,
    });

    return this._checkResponse<CardData[]>(res);
  }

  public async updateUserInfo(
    data: UserFormData
  ): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify(data),
    });

    return this._checkResponse<UserData>(res);
  }

  public async addCard(
    data: CardFormData
  ): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify(data),
    });

    return this._checkResponse<CardData>(res);
  }

  public async deleteCard(cardId: string): Promise<void> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._headers,
    });

    await this._checkResponse(res);
  }

  public async likeCard(
    cardId: string
  ): Promise<CardData> {
    const res = await fetch(
      `${this._baseUrl}/cards/${cardId}/likes`,
      {
        method: "PUT",
        headers: this._headers,
      }
    );

    return this._checkResponse<CardData>(res);
  }

  public async unlikeCard(
    cardId: string
  ): Promise<CardData> {
    const res = await fetch(
      `${this._baseUrl}/cards/${cardId}/likes`,
      {
        method: "DELETE",
        headers: this._headers,
      }
    );

    return this._checkResponse<CardData>(res);
  }

  public async updateAvatar(
    avatar: string
  ): Promise<UserData> {
    const res = await fetch(
      `${this._baseUrl}/users/me/avatar`,
      {
        method: "PATCH",
        headers: this._headers,
        body: JSON.stringify({
          avatar,
        }),
      }
    );

    return this._checkResponse<UserData>(res);
  }
}

const BASE_URL = "http://localhost:3001";

const api = new Api({
  baseUrl: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
export default api;