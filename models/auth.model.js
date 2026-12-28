import mongoose from "mongoose";
import userSchema from "../schemas/auth.schema.js";

const authDB = mongoose.connection.useDb("AuthDB");

const usersCollections = authDB.model("user", userSchema);

//* Mandatory to use Await
export const checkExistingUser = async (userName, userEmail) => await usersCollections.findOne({
    $or: [ 
        { userName: userName }, 
        { userEmail: userEmail } 
    ] 
})

export const findUserByEmail = async (userEmail) => await usersCollections.findOne({ userEmail: userEmail })

// Register user
export const registerNewUser = async (userName, userEmail, hashedPassword, userRole) => await usersCollections.create({
    userName: userName,
    userEmail: userEmail,
    userPassword: hashedPassword,
    userRole: userRole || "User"
})

export const updateUserPassword = async (userId, newHashedPassword) => await usersCollections.findByIdAndUpdate(userId, {
    userPassword: newHashedPassword
}, { new: true }).select("-userPassword")

export const fetchAllRegisteredUsers = async () => await usersCollections.find().select("-userPassword")