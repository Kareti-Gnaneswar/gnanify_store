const Users = require("../models/user.models")
const jwt = require("jsonwebtoken")

const { default: sentOtpViaWhatsapp } = require("../services/whatsappServices")

async function loginWithOtpViaWhatsapp(req , res){
    try{
        const {mobileNo} = req.body
        let findUser  = await Users.findOne({mobileNo})
        if(!findUser){
            findUser = new Users({mobileNo})  
            await findUser.save()
            console.log("user created succesfully")
        }

        const otp = Math.floor(100000+Math.random()*900000)
        console.log(otp)

        await sentOtpViaWhatsapp(mobileNo , otp)
        req.session.whatsappOtp = otp
        res.status(200).json({msg:"otp sent to whatsapp successful" , status : true})

    }catch(error){
        console.log(error)
        res.status(500).json({msg:"Internal server error" , status:500})
    } 
}

async function verifyWhatsappOtp(req , res){
    try{
        const {mobileNo  , otp} = req.body
        console.log("this is from verification" , req.session.whatsappOtp , otp)
        if(Number(req.session.whatsappOtp)===Number(otp)){
            const findUser = await Users.findOne({mobileNo})
            if(!findUser){
                return res.status(404).json({msg:"User not found" , status:false})
            }
            
            req.session.whatsappOtp= null 
            req.session.userId = findUser._id;
            req.session.mobileNo = findUser.mobileNo;

            const isExist = !!(findUser.name)

            const token = jwt.sign({userId:findUser._id} , process.env.JWT_SECRET)

            res.status(200).json({ message: 'OTP verified successfully', token, isExist })
        }else{
            return res.status(400).json({ message: 'Invalid OTP' });
        }

    }catch(error){
        console.log(error)
    }
}

module.exports = {loginWithOtpViaWhatsapp , verifyWhatsappOtp}