import * as modelHandlers from "../models/auth.model.js"
import * as guardian from "../config/auth.hash.js"
import jsonwebtoken from "jsonwebtoken";
import essentialCredentials from "../env.js";

// Welcome Auth
export const welcomeAuth = (req, res) => {
    res.send("Welcome to Auth")
}

// Register user
export const registerUser = async (req, res) => {
    try {
        // Get Information from frontend using req.body
        const { userName, userEmail, userPassword, userRole } = req.body;

        // Checking wether user already exists or not
        const existingUser = await modelHandlers.checkExistingUser(userName, userEmail);

        if (existingUser) {
            return res.status(409).json({
                status: 409,  //!409 - Conflict
                message: "A user with this Email or Username Already Exists!"
            })
        }

        if (userPassword.length < 8) {
            return res.status(409).json({
                status: 409,
                message: "A Password must be atleast 8 Chars Long"
            })
        }

        const hashedPassword = await guardian.generateHashedPassword(userPassword)

        const newUser = await modelHandlers.registerNewUser(userName, userEmail, hashedPassword, userRole);

        if (newUser) {
            res.status(200).json({
                status: 200,
                message: "User Registered Successfully!"
            })
        }
        else {
            res.status(500).json({
                status: 500,
                message: "Error: Something went wrong!"
            })
        }
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"+err
        })
    }
}

export const fetchAllRegisteredUsers = async (req, res) => {
    try {
        const registeredUsers = await modelHandlers.fetchAllRegisteredUsers();

        if (registeredUsers.length === 0) {
            return res.status(404).json({
                status: 404,
                message: "There are no Registered Users Currently"
            })
        }

        res.status(200).json({
            status: 200,
            message: registeredUsers
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"+err
        })
    }
}

// Login user
export const loginUser = async (req, res) => {
    try {
        const { userEmail, userPassword } = req.body;

        const existingUser = await modelHandlers.checkExistingUser("$$$", userEmail);

        if (!existingUser) {
            return res.status(404).json({
                status: 404,
                message: "No User with this Email Exists or Invalid Email!"
            })
        }

        const isPasswordValid = await guardian.isPasswordValid(userPassword, existingUser.userPassword);

        if (!isPasswordValid) {
            return res.status(404).json({
                status: 404,
                message: "Invalid Password Credentials!"
            })
        }

        // Generating the JWT Bearer Token
        const accessToken = jsonwebtoken.sign({
            userId: existingUser._id,
            userEmail: existingUser.userEmail,
            userRole: existingUser.userRole
        }, essentialCredentials.JWT_SECRET, {
            expiresIn: "30m"  //* h-hours, m-minutes, s-seconds, d-days
        })

        res.status(200).json({
            status: 200,
            message: "User Signed-In Successfully!",
            accessToken: accessToken
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"
        })
    }
}

export const changePassword = async (req, res) => {
    try {
        // Already LoggedIn user
        const userId = req.userInfo.userId;

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                status: 400,
                message: "Both Old Password and New Password are Required!"
            })
        }

        console.log(oldPassword, newPassword)

        const existingUser =  await modelHandlers.checkExistingUser("$$$", req.userInfo.userEmail);

        if (!existingUser) {
            return res.status(403).json({
                status: 403,
                message: "To Change Password, User must be LoggedIn"
            })
        }

        console.log(existingUser)

        const isOldPasswordValid = await guardian.isPasswordValid(oldPassword, existingUser.userPassword)

        console.log(isOldPasswordValid)

        if (!isOldPasswordValid) {
            return res.status(401).json({
                status: 401,
                message: "Invalid Old Password Credentials"
            })
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                status: 400,
                message: "New Password Should be atleast 8 Chars Long"
            })
        }

        const isNewPasswordSame = await guardian.isPasswordValid(newPassword, existingUser.userPassword);

        if (isNewPasswordSame) {
            return res.status(400).json({
                status: 400,
                message: "Old Password and New Password can't be Same!"
            })
        }

        const newHashedPassword = await guardian.generateHashedPassword(newPassword);

        const updatedUserData = await modelHandlers.updateUserPassword(userId, newHashedPassword);

        if (!updatedUserData) {
            return res.status(500).json({
                status: 500,
                message: "Error: Something went Wrong!"+"eeee"
            })
        }

        res.status(200).json({
            status: 200,
            message: "User Password Updated Successfully!",
            data: updatedUserData
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"+err
        })
    }
}

export const routeToAdmin = (req, res) => {
    res.status(200).json({
        status: 200,
        message: "Welcome to Admin Route"
    })
}

export const invalidPageHandler = (req, res) => {
    res.status(400).json({
        status: 404,
        message: "Error: Requested Page Not Found!"
    })
}