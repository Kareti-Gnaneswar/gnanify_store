const mongoose = require('mongoose');

const jobUploadSchema = mongoose.Schema({
    role: {
        type: String
    },
    experience: {
        type: String
    },
    location: {
        type: String
    },
    vacancy: {
        type: Number
    },
    job_no: {
        type: String
    },
    travel: {
        type: Boolean
    },
    job_category: {
        type: String
    },
    date_published: {
        type: String
    },
    employment_type: {
        type: String
    },
    work_model: {
        type: String
    },
    role_description: {
        type: String
    },
    eligibility: {
        type: String
    },
    about_employee: {
        type: String
    },
    we_offer: {
        type: String
    },
    employee_expect: {
        type: String
    },
})

module.exports = mongoose.model('jobUpload', jobUploadSchema);