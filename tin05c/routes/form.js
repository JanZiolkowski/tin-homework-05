var express = require('express')
var router = express.Router();

const formController = require('../controllers/formController');

router.get('/',formController.showForm);

module.exports = router;
