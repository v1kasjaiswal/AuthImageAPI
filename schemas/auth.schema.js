import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: { type: String, minlength: 2, maxlength: 100, required: true, unique: true, trim: true, lowercase: true },
    userEmail: { type: String, unique: true, required: true, lowercase: true, trim: true },
    userPassword: { type: String, minLength: 8, required: true, trim: true },
    userRole: { type: String, enum: ["User", "Admin"], default: "User" }
}, {
    timestamps: true
})

export default userSchema;