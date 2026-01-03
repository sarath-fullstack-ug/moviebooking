const User = require("../models/user.model");
const Coupon = require("../models/coupon.model");
const bcrypt = require("bcryptjs");

/* Signup logic */
async function signUp(userData) {
    const user = await User.create(userData);
    return {
        message: "User registered successfully",
        user
    };
}

/* Login logic */
async function login({ email, password }) {

    if (!email || !password) {
        throw { status: 400, message: "Email and password are required" };
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
        throw { status: 401, message: "Invalid email or password" };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw { status: 401, message: "Invalid email or password" };
    }

    const token = user.generateToken();

    await User.findByIdAndUpdate(user._id, {
        accesstoken: token,
        isLoggedIn: true
    });

    return {
        message: "Login successful",
        token
    };
}

/* Logout logic */
async function logout(userId) {
    await User.findByIdAndUpdate(userId, {
        isLoggedIn: false,
        accesstoken: ""
    });
}

/* Get all coupons */
async function getAllCoupons() {
    return await Coupon.find();
}

/* Get coupon by code */
async function getCouponByCode(couponid) {
    if (!couponid) throw { status: 400, message: "Coupon ID required" };

    const coupon = await Coupon.findOne({ couponid });
    if (!coupon) throw { status: 404, message: "Coupon not found" };

    return coupon;
}

/* Get user bookings */
async function getUserBookings(userId) {
    const user = await User.findById(userId)
        .populate("bookingRequests.show")
        .populate("bookingRequests.coupon");

    if (!user) throw { status: 404, message: "User not found" };

    return user.bookingRequests;
}

/* Book show (placeholder for atomic booking) */
async function bookShow(userId, payload) {
    // integrate atomic booking service later
    return {
        message: "Show booking logic to be implemented",
        payload
    };
}

module.exports = {
    signUp,
    login,
    logout,
    getAllCoupons,
    getCouponByCode,
    getUserBookings,
    bookShow
};
