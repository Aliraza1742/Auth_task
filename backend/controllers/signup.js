
import bcrypt from "bcryptjs";
import User from "../models/User.js";


export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ msg: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};