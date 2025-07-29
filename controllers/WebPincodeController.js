const Pincode=require('../models/WebPincode')

async function WebPincode(req,res){

    try{
       const {pincode}=req.body
       if(!pincode){
        req.status("please enter the pincode")
       }
       const pincodeaddress = new Pincode({
        pincode
       })
       await pincodeaddress.save()
       res.status(200).json({message:"successfully stored the user pincode"})
    }
    catch(e){
          res.status(500).json({message:"failed to store the user pincode"})
    }
}
module.exports=WebPincode