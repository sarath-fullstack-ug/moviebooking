const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            required: true
        },
        couponid: {
            type: Number,
            required: true,
            unique: true
        },
        discountValue: {
            type: Number,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Coupon", couponSchema);
