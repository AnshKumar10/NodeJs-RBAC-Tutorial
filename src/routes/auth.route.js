import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { validateRequestPayload } from "../middlewares/validate.middleware.js";
import {
  userLoginSchema,
  userRegistrationSchema,
} from "../validations/auth.schema.js";

const router = express.Router();

router.post(
  "/register",
  validateRequestPayload(userRegistrationSchema),
  register
);
router.post("/login", validateRequestPayload(userLoginSchema), login);

export default router;
