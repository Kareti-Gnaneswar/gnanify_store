const express=require('express')
const router= express.Router()
const Webpres=require('../controllers/WebPrescriptionController')

router.post('/Prescription',Webpres)
module.exports=router