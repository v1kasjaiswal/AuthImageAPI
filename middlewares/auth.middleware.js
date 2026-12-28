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
        return res.status(401).json({
            status: 401,
            message: "Invalid or Expired Token!"
        })
    }
}

export default authMiddleware;