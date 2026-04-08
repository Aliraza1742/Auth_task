import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  googleId: String,
  authType: { type: String, enum: ['email', 'google'], default: 'email' },
}, { timestamps: true });

export default mongoose.model("User", userSchema);