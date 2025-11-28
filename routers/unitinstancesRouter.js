//import
const express = require("express");
//setup
const router = express.Router();

//import controller
const unitinstancesController = require("../controllers/unitinstancesController")

//index
router.get('/', unitinstancesController.index)

//show
router.get('/:id', unitinstancesController.show)

module.exports = router;