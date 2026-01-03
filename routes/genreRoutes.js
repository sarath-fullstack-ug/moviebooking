
const express = require("express");
const router = express.Router();
const genreController = require("../controllers/genreController");
// Define routes for book resource
router.get("/", genreController.findAllGenres);
module.exports = router;
