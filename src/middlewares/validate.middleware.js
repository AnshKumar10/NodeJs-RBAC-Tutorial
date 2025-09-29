import { ZodError } from "zod";
import ApiError from "../utils/apiError.js";

export function validateRequestPayload(schema) {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        }));

        return next(new ApiError(400, formattedErrors, "Validation failed"));
      }

      return next(new ApiError(500, [], "Internal Server Error", error.stack));
    }
  };
}
