import mongoose from "mongoose";
import { urlRegex } from "../utils/validators.js";

interface IUser {
  name: string;
  about: string;
  avatar: string;
}

const userSchema = new mongoose.Schema<IUser>({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) => urlRegex.test(value),
      message: "El enlace del avatar no es válido",
    },
  },
});

const User = mongoose.model<IUser>("User", userSchema);

export default User;