const adminMiddleware = (req, res, next) => {

    if (!req.userInfo || req.userInfo.userRole !== "Admin") {
        return res.status(403).json({
            status: 403,
            message: "Admin Page Forbidden, Only Admin Users can access this page!"
        })
    }

    next();
}

export default adminMiddleware;