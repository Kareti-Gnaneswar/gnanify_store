const Access=require('../models/EarlyAccess')

 async  function emailAccess(req,res){
    try{
     const {email}=req.body
     if(!email){
        res.status(400).json({message:"please enter the email"})
     }
     const newEmail= new Access({
        email
     })
     await newEmail.save()
     res.status(200).json({message:"email submitted successfully for early access"})
    }
    catch(e){
        console.log("error",e);
        res.status(500).json({message:"failed to submit mail to early access"})
    }
}
module.exports=emailAccess