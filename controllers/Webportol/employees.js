const s3 = require('../../config/s3')
const employeesSchema = require("../../models/Webprotol/employees.model")
const { DeleteObjectCommand } = require("@aws-sdk/client-s3")

async function EmployeesDetails(req, res) {
    try {
        console.log("this is upload", req.file)
        const employeeUrl = req.file.location
        console.log("this is employee details" , req.body)
        const {employeeName , employeedesignation , Aboutemployee} = req.body
        if (!employeeUrl) {
            return res.status(404).json({ msg: "Please provide the img" })
        }
      
        const employeeimg = new employeesSchema({
            employeeUrl,
            key: req.file.key,
            employeeName , employeedesignation , Aboutemployee
        })

        await employeeimg.save()
        res.status(200).json({ msg: "uploaded successfully", status: true, data: employeeimg })

    } catch (err) {
        console.log(err)
        res.status(500).json({ msg: "Internal server error", error: err })
    }

}
async function getallemployee(req, res) {
    try {
        const employee = await employeesSchema;
        res.status(200).json({ data: employee });
    } catch (error) {
        res.status(500).json({ msg: "Internal server error", error })
    }
}
module.exports = {
    EmployeesDetails,
    getallemployee,
}