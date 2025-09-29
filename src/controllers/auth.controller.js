import UserModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

export const register = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;

    const existingUser = await UserModel.findOne({ username });

    if (existingUser) {
      throw new ApiError(409, [], "Username already taken");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new UserModel({
      username,
      password: hashedPassword,
      role,
    });
    await user.save();

    const response = new ApiResponse(201, null, "User registered successfully");
    return res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await UserModel.findOne({ username });

    if (!user) {
      throw new ApiError(404, [], "User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new ApiError(401, [], "Invalid credentials");
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const response = new ApiResponse(200, { token }, "Login successful");
    return res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};
