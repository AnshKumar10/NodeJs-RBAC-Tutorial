import jwt from "jsonwebtoken";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

const verifyToken = (req, res, next) => {
  const headers = req.headers.authorization || req.headers.Authorization;

  if (!headers || !headers.startsWith("Bearer ")) {
    const error = new ApiError(
      401,
      [],
      "Authorization token missing or invalid"
    );

    return res
      .status(error.statusCode)
      .json(new ApiResponse(error.statusCode, null, error.message));
  }

  const token = headers.split(" ")[1];

  if (!token) {
    const error = new ApiError(401, [], "Token not found");
    return res
      .status(error.statusCode)
      .json(new ApiResponse(error.statusCode, null, error.message));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    const apiError = new ApiError(
      401,
      [],
      "Invalid or expired token",
      error.stack
    );
    return res
      .status(apiError.statusCode)
      .json(new ApiResponse(apiError.statusCode, null, apiError.message));
  }
};

export default verifyToken;
