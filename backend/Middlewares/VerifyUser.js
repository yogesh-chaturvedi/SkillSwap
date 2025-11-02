const UserModel = require('../Models/User')
const jwt = require('jsonwebtoken');
const VerifyUser = async (req, res, next) => {
    try {
        const token = req.cookies.Token;
        if (!token) {
            return res.status(400).json({ message: 'You Are Unauthorized', success: false })
        }
        else {
            const decoded = await jwt.verify(token, process.env.JWT_SECRET);

            const user = await UserModel.findOne({ email: decoded.userEmail });

            if (!user) {
                return res.status(400).json({ message: 'User Not Found', success: false })
            }

            req.user = user;
            next();
        }
    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something went wrong', success: false, error })
    }
}
module.exports = VerifyUser;