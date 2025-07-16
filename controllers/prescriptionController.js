const S3  =  require("../config/s3")
const Prescription = require("../models/Prescription")
const {DeleteObjectCommand} = require("@aws-sdk/client-s3")

async function uploadPrescription(req , res){
    try{
        console.log("this is upload" , req.file)
        const prescriptionUrl = req.file.location  
        const {userId} = req.body

        const prescriptionId = Date.now().toString()

        if(!prescriptionUrl && userId){
            return res.status(404).json({msg:"Please provide all the details"})
        }

        const upload = new Prescription({
            userId , 
            prescriptionId , 
            prescriptionUrl , 
            key:req.file.key
        })

        await upload.save()

        res.status(200).json({msg:"uploaded successfully" , status:true , data:upload})

    }catch(err){
        console.log(err)
        res.status(500).json({msg:"Internal server error" , error:err})
    }
}
async function getallprescription(req, res) {
    try {
        const prescriptions = await Prescription.find(); 
        res.status(200).json({data:prescriptions});
    } catch (err) {
        console.error(err);
        res.status(500).json({msg: "Failed to fetch prescriptions", error: err});
    }
}

async function getprescription(req, res) {
    try{
        const userId = req.userId
        const precription = await Prescription.find({userId});
        res.status(200).json({data: precription});
    }catch(error){
        res.status(500).json({msg:"Internal server error" , error})
    }
}


async function deleteprescription(req, res){
    try{
        console.log("Bucket: ", process.env.AWS_BUCKET_NAME)
        const fileKey = req.query.key 
        const prescriptionId = req.params.id
        console.log("this is key file" , fileKey)
        if(!fileKey){
            return res.status(400).json({msg:"File key doesn't match"})
        }
        const deletePre = await Prescription.deleteOne({prescriptionId});
        const params = {
            Bucket:process.env.AWS_BUCKET_NAME , 
            Key:fileKey
        }
        await S3.send(new DeleteObjectCommand(params));
        res.status(200).json({msg: "Deleted successfully", status:true , deletePre })
        
    }catch(error){
        console.log(error)
        res.status(500).json({msg:"Internal server error"})
    }
}

async function verifyPrescription(req , res){
    try{
        const {id} = req.params
        const editPrescription = await Prescription.updateOne({prescriptionId:id} , {$set:{isVerified:true}})
        res.status(200).json({msg:"verified successfully" , status:true})
    }catch(err){

        console.log("Error in verifying prescription")
        res.status(500).json({msg:"Internal server error"})
    }
}

async function getprescriptionById(req , res){
    try{
        const {id} = req.params
        console.log(id)
        const getprescription = await Prescription.findOne({prescriptionId:id})
        console.log(getallprescription)
        res.status(200).json(getprescription)
    }catch(err){
        console.log("Error in getting prescription by id" , err)
        res.status(500).json({msg:"Internal server error" , err})
    }
}

async function unverifyprescription(req, res) {
    try{
   
        const userId = req.userId
        const precription = await Prescription.find({userId , isVerified:false});
        res.status(200).json({data: precription});
    }catch(error){
        res.status(500).json({msg:"Internal server error" , error})
    }
}
module.exports = {
    uploadPrescription,
    getallprescription,
    getprescription , 
    deleteprescription,
    verifyPrescription,
    getprescriptionById,
    unverifyprescription
}



