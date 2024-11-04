var express = require('express')
var router = express.Router();

const calculatorController
    = require('../controllers/calculatorController');

router.get('/',calculatorController.showForm)
router.post('/',calculatorController.afterSending)

module.exports = router;