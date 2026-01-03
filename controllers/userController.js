const userService = require("../services/user.service");

/* Signup */
async function signUp(req, res) {
    try {
        const result = await userService.signUp(req.body);
        return res.status(201).json(result);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

/* Login */
async function login(req, res) {
    try {
        const result = await userService.login(req.body);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message || "Internal Server Error"
        });
    }
}

/* Logout */
async function logout(req, res) {
    try {
        await userService.logout(req.user.id);
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

/* GET /coupons */
async function coupons(req, res) {
    try {
        const coupons = await userService.getAllCoupons();
        return res.status(200).json({ data: coupons });
    } catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

/* GET /getCouponCode */
async function getCouponCode(req, res) {
    try {
        const coupon = await userService.getCouponByCode(req.query.couponid);
        return res.status(200).json({ coupon });
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message
        });
    }
}

/* GET /bookings */
async function bookings(req, res) {
    try {
        const bookings = await userService.getUserBookings(req.user.id);
        return res.status(200).json({ data: bookings });
    } catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

/* Book show */
async function bookShow(req, res) {
    try {
        const booking = await userService.bookShow(req.user.id, req.body);
        return res.status(201).json(booking);
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message
        });
    }
}

module.exports = {
    signUp,
    login,
    logout,
    coupons,
    getCouponCode,
    bookings,
    bookShow
};
