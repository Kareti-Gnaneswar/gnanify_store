const express = require('express')
const  router = express.Router()
const jobController = require("../controllers/jobController")

router.post('/job', jobController.createJob)
router.get('/alljobs', jobController.getAllJobs)
router.get('/deletejob',jobController.deleteJob)
router.get('/search',jobController.searchjob);
router.get('/searches',jobController.searchjobs)
module.exports = router 