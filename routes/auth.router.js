import express from "express";
import * as controllerHandlers from "../controllers/auth.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const authRouter = express.Router();

authRouter.get("/", controllerHandlers.welcomeAuth);

authRouter.post("/register", controllerHandlers.registerUser);

authRouter.get("/get", authMiddleware, adminMiddleware, controllerHandlers.fetchAllRegisteredUsers)

authRouter.post("/login", controllerHandlers.loginUser);

authRouter.post("/changepassword", authMiddleware, controllerHandlers.changePassword);

authRouter.use(controllerHandlers.invalidPageHandler);

export default authRouter;