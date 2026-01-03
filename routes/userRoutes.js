
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/auth.middleware");

// Define routes for book resource
router.post("/signup", userController.signUp);
router.post("/login", userController.login);
router.post("/logout", userController.logout);

router.post("/bookShow", auth, userController.bookShow);
router.get("/bookings", auth, userController.bookings);
router.get("/coupons", auth, userController.coupons);
router.get("/getCouponCode", auth, userController.getCouponCode);
router.post("/logout", auth, userController.logout);

module.exports = router;
