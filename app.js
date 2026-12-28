import express from "express"
import multer from "multer";
import authRouter from "./routes/auth.router.js";
import essentialCredentials from "./env.js";
import connectDB from "./database/auth.db.js";
import userRouter from "./routes/user.router.js";
import adminRouter from "./routes/admin.router.js";
import imageRouter from "./routes/image.router.js";
import { invalidPageHandler } from "./controllers/auth.controller.js";

const app = express();

//! Always place this body parser middleware before defining router middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

//* Now "register" router will be like this /api/auth/register
app.use("/api/auth", authRouter);
app.use("/api/home", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/image", imageRouter);

app.use(invalidPageHandler);

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            status: 400,
            message: err.message
        });
    }

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            status: 400,
            message: "Invalid JSON payload"
        });
    }

    if (err?.message?.includes("Only Image Files are allowed")) {
        return res.status(400).json({
            status: 400,
            message: err.message
        });
    }

    return res.status(500).json({
        status: 500,
        message: "Error: Something went Wrong!"
    });
});

await connectDB();

app.listen(essentialCredentials.PORT, () => {
    console.log("Server started running!")
})