const express=require('express')
const router=express.Router()
const EarlyAccess=require('../controllers/EarlyAccessController')

router.post('/EAccess',EarlyAccess)
module.exports= router