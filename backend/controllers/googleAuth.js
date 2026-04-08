import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const googleAuthCallback = async (req, res) => {
  try {
    const { id, displayName, email } = req.user;
    
    let user = await User.findOne({ googleId: id });

    if (!user) {
      // Check if email already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        existingUser.googleId = id;
        existingUser.authType = 'google';
        await existingUser.save();
        user = existingUser;
      } 
      else {
        user = await User.create({
          name: displayName,
          email,
          googleId: id,
          authType: 'google',
        });
      }
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}?token=${token}&user=${JSON.stringify(user)}`);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const googleSignupLogin = async (req, res) => {
  try {
    const { googleToken } = req.body;

    // Verify Google token (you can use google-auth-library for production)
    // For now, we'll assume token is valid
    const { id, email, name } = req.body;

    let user = await User.findOne({ googleId: id });

    if (!user) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        existingUser.googleId = id;
        existingUser.authType = 'google';
        await existingUser.save();
        user = existingUser;
      } else {
        user = await User.create({
          name,
          email,
          googleId: id,
          authType: 'google',
        });
      }
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};