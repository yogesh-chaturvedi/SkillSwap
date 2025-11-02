const express = require('express');
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation');
const { signupController, loginController, fetchUserControllers } = require('../Controllers/AuthControllers');
const VerifyUser = require('../Middlewares/VerifyUser');
const router = express.Router();

// signup
router.post('/signup', signupValidation, signupController)

// login
router.post('/login', loginValidation, loginController)

// fetch all users
router.get('/fetchUsers', VerifyUser, fetchUserControllers)
// i need to make its controllers 


module.exports = router;