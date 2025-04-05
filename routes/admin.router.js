import express from "express";
import * as controllerHandlers from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const adminRouter = express.Router()

// Securing Admin Route with authMiddleware and adminMiddleware
adminRouter.get("/welcome", authMiddleware, adminMiddleware, controllerHandlers.routeToAdmin);

adminRouter.use(controllerHandlers.invalidPageHandler);

export default adminRouter;