import { register, login, getProfile } from "../controllers/auth.controller.js";
import { registerValidator, loginValidator, validate } from "../validators/auth.validator.js";
import { Router } from "express";

const authRouter = Router();
    /**
     * @route POST /api/auth/register
     * @desc Register a new user
     * @access Public   
     * @body { username, email, password }
     */
authRouter.post("/register", registerValidator, validate, register);
authRouter.post("/login",    loginValidator,    validate, login);
authRouter.get("/profile",   getProfile);

export default authRouter;