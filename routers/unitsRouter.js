//import
const express = require("express");
//setup
const router = express.Router();

//import controller
const unitsRouter = require("../controllers/unitsController")

//index
router.get('/', unitsRouter.index)

//show
router.get('/:id', unitsRouter.show)

module.exports = router;