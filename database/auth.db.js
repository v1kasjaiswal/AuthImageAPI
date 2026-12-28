import mongoose from "mongoose";
import essentialCredentials from "../env.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essentialCredentials.DATABASE_URI);
        console.log("Connected To Database");
    }
    catch (err) {
        console.error(`Database Connection Error: ${err}`);
        process.exit(1);
    }
}

export default connectDB;