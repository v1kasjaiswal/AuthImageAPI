import express from "express";
import * as controllerHandlers from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { fetchImages } from "../controllers/image.controller.js";
import { invalidPageHandler } from "../controllers/auth.controller.js";

const userRouter = express.Router()

// Multiple Middleware Handlers can be passed in between here
userRouter.get("/welcome", authMiddleware, controllerHandlers.routeToHome);

userRouter.get("/about", authMiddleware, controllerHandlers.routeToAbout);

userRouter.get("/images", authMiddleware, fetchImages);

userRouter.use(invalidPageHandler);

export default userRouter;