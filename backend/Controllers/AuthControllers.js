const UserModel = require('../Models/User')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// signup controller 
const signupController = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        // i need to create schema first
        const isPresent = await UserModel.findOne({ email });
        if (isPresent) {
            res.status(400).json({ message: 'there is Already An Account', success: false })
        }

        // hassing password for safety
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new UserModel({
            name: name,
            email: email,
            password: hashedPassword
        })

        user.save();

        res.status(200).json({ message: 'Account Created Successfully ', success: true })
    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something went wrong', success: false, error })
    }
}

// login controller 
const loginController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const isPresent = await UserModel.findOne({ email });

        if (!isPresent) {
            res.status(400).json({ message: 'Account Not Found', success: false })
        }
        // comparing passwords
        const isMatch = await bcrypt.compare(password, isPresent.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Inccorect Password', success: false })
        }

        // creation token
        const token = jwt.sign({ userEmail: isPresent.email, userId: isPresent._id }, process.env.JWT_SECRET);

        // setting token in cookies
        res.cookie('Token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
        })

        res.status(200).json({ message: 'Login Successfully', success: true })
    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something went wrong', success: false, error })
    }
}

const fetchUserControllers = async (req, res, next) => {
    try {
        res.status(200).json({ message: "User Fetched Successfully", success: true, User: req.user })
    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something Went Wrong', success: false, error })
    }
}

module.exports = { signupController, loginController, fetchUserControllers }