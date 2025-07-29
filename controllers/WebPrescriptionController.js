const WebPrescription=require('../models/WebPrescription');
async function Webpres(req,res){

    try{
        const {name,contact,gender,age,subject,additionaldetails,address,imageurl,id}=req.body
        if(!name || !contact || !address || !imageurl || !id){
            return res.status(400).json({message:"please fill all the details"})
        }
        const UserPrescription = new  WebPrescription({
            name,contact,gender,age,subject,additionaldetails,address,imageurl,id
        })
        await UserPrescription.save()
        res.status(200).json({message:"succesfully saved the user prescription"})
    }
    catch(e){
        console.log("error",e);
        res.status(500).json({message:"failed to save the user prescription"})
        
    }
}

module.exports=Webpres