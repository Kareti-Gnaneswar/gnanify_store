const express = require("express");
const upload = require("../middlewares/upload");
const { uploadPrescription, getallprescription, getprescription , deleteprescription, verifyPrescription, getprescriptionById, unverifyprescription } = require("../controllers/prescriptionController");
const userAuth = require("../middlewares/userAuth");

const router = express.Router()

//upload prescription
router.post("/upload-prescription" , upload.single("file") , uploadPrescription)

//get all prescription 
router.get("/allprescription", getallprescription )

//get precription by user id 
router.get('/prescription/:id',userAuth, getprescription)

//delete prescription 
router.delete("/deleteprescription/:id", deleteprescription)

//verifing prescription
router.put("/verify/:id" , verifyPrescription)

//unverifing prescription
router.get('/unverify/:id', userAuth, unverifyprescription)

//get prescription
router.get("/prescriptionById/:id" , getprescriptionById)

module.exports = router