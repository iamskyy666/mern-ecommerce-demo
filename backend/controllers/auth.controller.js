import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = await userModel.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists ⚠️" });
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create User
    await userModel.create({
      name,
      email,
      password: hashPassword,
    });

    res.json({
      message: "User signed-up/registered successfully ✅",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error ⚠️",
      error,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check if user exists
    const userExists = await userModel.findOne({ email });
    if (!userExists) {
      return res.status(400).json({ message: "User not found ⚠️" });
    }

    // Compare passwords
    const matchPassword = await bcrypt.compare(password, userExists.password);

    if (!matchPassword) {
      return res.status(400).json({ message: "Invalid credentials ⚠️" });
    }

    // Generate JWT
    const token = jwt.sign({ id: userExists._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Upon success
    res.json({
      message: "✅ Logged-In successfully!",
      token,
      user: {
        id: userExists._id,
        name: userExists.name,
        email: userExists.email,
      },
    });
  } catch (error) {
    console.log("⚠️ ERROR:", error);
    res.status(500).json({ message: "Server Error ⚠️", err: error.message });
  }
};
