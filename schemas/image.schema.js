import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    imageId: { type: String, required: true },
    imageUrl: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }
}, {timestamps: true})

export default imageSchema;