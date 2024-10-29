var express = require('express');
var router = express.Router();

//Importing some code from project, use relative path with 2 dots or single dot
const userController = require('../controllers/userController')

/* GET users listing. */
//This link is relative:
router.get('/',userController.showAddUserForm) //authController.checkLogin, <- as a middleware to use next

router.post('/addUser',userController.addUser)

/*router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});*/

module.exports = router;
