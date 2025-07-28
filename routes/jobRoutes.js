const express = require('express');
const router = express.Router();

const departmentController = require('../controllers/Jobs/department');


// //Job Routes 
// router.post('/job', jobController.createJob);
// router.get('/alljobs', jobController.getAllJobs);
// router.get('/deletejob', jobController.deleteJob);
// router.get('/search', jobController.searchjob);
// router.get('/searches', jobController.searchjobs);

//Department Routes
router.post('/department', departmentController.createDepartment);
router.get('/departments', departmentController.getAllDepartments);
router.get('/department/:id', departmentController.getDepartmentById);
router.put('/department/:id', departmentController.updateDepartment);
router.delete('/department/:id', departmentController.deleteDepartment);
router.get('/search',departmentController.searchjobs);

module.exports = router;
