//import
const express = require("express");
//setup
const router = express.Router();

//import controller
const playersController = require("../controllers/playersController")

//index
router.get('/', playersController.index)

//show
router.get('/:id', playersController.show)

module.exports = router;