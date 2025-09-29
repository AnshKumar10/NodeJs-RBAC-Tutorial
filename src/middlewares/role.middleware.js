import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      const error = new ApiError(401, [], "User authentication required");
      return res
        .status(error.statusCode)
        .json(new ApiResponse(error.statusCode, null, error.message));
    }

    if (!allowedRoles.includes(req.user.role)) {
      const error = new ApiError(403, [], "Permission Denied");
      return res
        .status(error.statusCode)
        .json(new ApiResponse(error.statusCode, null, error.message));
    }

    next();
  };
};

export default authorizeRoles;
