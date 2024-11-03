var express = require('express')
var router = express.Router();

const formController = require('../controllers/formController');

router.get('/',formController.showInitialForm);

router.post('/',formController.showForm);

module.exports = router;
