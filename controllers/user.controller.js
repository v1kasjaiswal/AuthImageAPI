export const routeToHome = (req, res) => {

    const { userId, userEmail, userRole } = req.userInfo

    res.status(200).json({
        status: 200,
        message: "Welcome to Home Route",
        userId: userId,
        userEmail: userEmail,
        userRole: userRole
    })
}

export const routeToAbout = (req, res) => {
    res.status(200).json({
        status: 200,
        message: "Welcome to About Route"
    })
}