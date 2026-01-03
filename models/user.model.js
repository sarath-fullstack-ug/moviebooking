const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* Booking Request Sub-schema */
const bookingRequestSchema = new mongoose.Schema(
    {
        reference_number: {
            type: Number,
            required: true
        },
        coupon: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Coupon"
        },
        show: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Show"
        },
        tickets: [Number]
    },
    { _id: false }
);


/* Main User Schema */
const userSchema = new mongoose.Schema(
    {
        userid: {
            type: Number,
            required: true,
            unique: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        first_name: {
            type: String,
            required: true,
            trim: true
        },
        last_name: {
            type: String,
            required: true,
            trim: true
        },
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        contact: {
            type: String,
            required: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ["admin", "user"],
            default: "user"
        },
        isLoggedIn: {
            type: Boolean,
            default: false
        },
        uuid: {
            type: String,
            default: ""
        },
        accesstoken: {
            type: String,
            default: ""
        },
        coupons: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Coupon"
                }
            ],
            default: []
        },
        bookingRequests: {
            type: [bookingRequestSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

/* 🔐 Hash password */
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

/* ⚡ Generate JWT */
userSchema.methods.generateToken = function () {
    return jwt.sign(
        {
            id: this._id,
            role: this.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
};

const User = mongoose.model("User", userSchema);
module.exports = User;
