import logger from "../config/logger.js";
import ApiError from "../utils/apiError.js";

const errorMiddleware = (err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      success: false,
      message: err.message,
      errors: err.errors,
      data: err.data,
    });
  }

  logger.error("Unhandled Error:", err);

  return res.status(500).json({
    statusCode: 500,
    success: false,
    message: "Internal Server Error",
    errors: [],
    data: null,
  });
};

export default errorMiddleware;
