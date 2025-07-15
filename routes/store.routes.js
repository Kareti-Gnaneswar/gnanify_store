const express = require('express');
const router = express.Router();
const { addStore, getAllStores, checkServiceability} = require('../controllers/store.Controller');

router.post('/add', addStore);
router.get('/allstores', getAllStores);
router.post('/check-serviceability', checkServiceability);

module.exports = router;