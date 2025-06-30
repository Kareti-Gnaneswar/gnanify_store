const express = require('express');
const router = express.Router();
const userAuth = require('../middlewares/userAuth')
const {  getid,createUser,registerUsers, otpLogin, startRoute, verifyOtp, deleteUser, getUserDetails, emailOtp,updateUser,updateUserById  } = require('../controllers/user.controllers')
const User=require('../models/user.models');
const { loginWithOtpViaWhatsapp, verifyWhatsappOtp } = require('../controllers/LoginControllers');
//starter route
router.get('/', startRoute)
//otp login
router.post('/login',otpLogin)

//register user
router.put('/register', userAuth ,registerUsers)

//verify otp
router.post('/verify-otp', verifyOtp)

// delete user
router.delete('/delete-user/:id', deleteUser)

//get user details 
router.get('/user-details' ,userAuth,  getUserDetails)


//send mail otp     
router.post('/email-otp', emailOtp )

router.put('/updat/:id',updateUser)

 router.put('/user/update/:id', updateUserById);
router.post('/post',createUser)
router.put('/updateAddress' , userAuth, )

router.get('/getbyid/:id', getid)

//whatspp send otp 
router.post('/whatsapp-otp' , loginWithOtpViaWhatsapp)
router.post('/whatapp-otp-verification' , verifyWhatsappOtp)

//whatsapp verify otp 


module.exports = router
