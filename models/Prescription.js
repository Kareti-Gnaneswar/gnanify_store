
const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    prescriptionId:{
        type: String,
        required: true
    },
    prescriptionUrl: {
        type: String,
        required: true
    },
    orderId: {
        type: String
    },
    isVerified: {
        type: Boolean , 
        default:false
    },
    key:{
        type:String
    },
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
