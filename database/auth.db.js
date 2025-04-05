import mongoose from "mongoose";
import essentialCredentials from "../env.js";

const connectDB = async () => {
    await mongoose.connect(essentialCredentials.DATABASE_URI)
        .then(() => console.log("Connected To Database"))
        .catch((err) => console.log(`Error: ${err}`) )
}

export default connectDB;