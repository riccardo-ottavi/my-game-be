//import
const express = require("express");

//setup
const router = express.Router();

//import controller
const combatlogController = require("../controllers/combatlogController")


//index
router.get('/', combatlogController.index)

//show
router.get('/:id', combatlogController.show)

module.exports = router;