const Joi = require('joi');

// validation function for signup
const signupValidation = (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const schema = Joi.object({
            username: Joi.string().min(3).max(30).required(),
            useremail: Joi.string().email().min(3).max(30).required(),
            userpassword: Joi.string().min(3).max(12).required(),
        })
        const { error } = schema.validate({
            username: name,
            useremail: email,
            userpassword: password
        })

        if (error) {
            res.status(400).json({ message: 'Validation Error', success: false, error })
        }

        next();

    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something went wrong', success: false, error })
    }
}

// validation function for login
const loginValidation = (req, res, next) => {
    try {
        const { email, password } = req.body;
        const schema = Joi.object({
            useremail: Joi.string().email().min(3).max(30).required(),
            userpassword: Joi.string().min(3).max(12).required(),
        })
        const { error } = schema.validate({
            useremail: email,
            userpassword: password
        })

        if (error) {
            res.status(400).json({ message: 'Validation Error', success: false, error })
        }

        next();

    }
    catch (error) {
        console.error('error', error);
        res.status(400).json({ message: 'Something went wrong', success: false, error })
    }
}

module.exports = { signupValidation, loginValidation }