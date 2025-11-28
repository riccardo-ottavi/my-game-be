//import
const express = require("express");
//setup
const router = express.Router();

//import controller
const factionsController = require("../controllers/factionsController")

//index
router.get('/', factionsController.index)

//show
router.get('/:id', factionsController.show)

module.exports = router;