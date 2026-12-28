import express from "express";
import * as imageControllers from "../controllers/image.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";
import imageMiddleware from "../middlewares/image.middleware.js";
import { invalidPageHandler } from "../controllers/auth.controller.js";

const imageRouter = express.Router();

imageRouter.post("/upload", authMiddleware, adminMiddleware, imageMiddleware.single("image"), imageControllers.uploadImage);

imageRouter.delete("/remove/:imageId", authMiddleware, adminMiddleware, imageControllers.deleteImage);

imageRouter.use(invalidPageHandler);

export default imageRouter;