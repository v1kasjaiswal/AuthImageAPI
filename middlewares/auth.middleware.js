import jsonwebtoken from "jsonwebtoken";
import essentialCredentials from "../env.js";

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    const bearerToken = authHeader && authHeader.split(" ")[1]

    if (!bearerToken) {
        return res.status(401).json({
            status: 401,
            message: "User Access Denied!"
        })
    }

    try {
        const decodedToken = jsonwebtoken.verify(bearerToken, essentialCredentials.JWT_SECRET)
    
        req.userInfo = decodedToken

        next();
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            message: "Error: Something went Wrong!"+err
        })
    }
}

export default authMiddleware;