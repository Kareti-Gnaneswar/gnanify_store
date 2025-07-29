const express=require('express')
const router=express.Router()
const Pincode=require('../controllers/WebPincodeController')

router.post('/P',Pincode)
module.exports=router