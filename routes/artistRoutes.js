
const express = require("express");
const router = express.Router();
const artistController = require("../controllers/artistController");
// Define routes for book resource
router.get("/", artistController.findAllArtists);
module.exports = router;
