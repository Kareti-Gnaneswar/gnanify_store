const express = require("express");
const upload = require("../middlewares/employee");
const { EmployeesDetails, getallemployee } = require("../controllers/Webportol/employees");

const router = express.Router()

//upload employees images
router.post("/uploademployee" , upload.single("employeeUrl") , EmployeesDetails)

//get all employees 
router.get("/allemployees", getallemployee )

module.exports = router