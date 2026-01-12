const express = require('express')
const { hello, hello2 } = require('../controllers/testcontroller')


const router = express.Router()

router.get('/hello',hello)
router.get('/hello',hello2)

module.exports = router