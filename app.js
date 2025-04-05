import express from "express"
import authRouter from "./routes/auth.router.js";
import essentialCredentials from "./env.js";
import connectDB from "./database/auth.db.js";
import userRouter from "./routes/user.router.js";
import adminRouter from "./routes/admin.router.js";
import imageRouter from "./routes/image.router.js";

const app = express();

//! Always place this body parser middleware before defining router middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

//* Now "register" router will be like this /api/auth/register
app.use("/api/auth", authRouter);
app.use("/api/home", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/image", imageRouter)

await connectDB();

app.listen(essentialCredentials.PORT, () => {
    console.log("Server started running!")
})