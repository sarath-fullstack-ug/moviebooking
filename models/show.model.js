const mongoose = require("mongoose");

/* Theatre Sub-schema */
const theatreSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true }
    },
    { _id: false }
);

/* Show Sub-schema */
const showSchema = new mongoose.Schema(
    {
        showid: { type: Number, unique: true },
        id: {
            type: Number,
            required: true
        },
        theatre: theatreSchema,
        language: {
            type: String,
            required: true,
            trim: true
        },
        show_timing: {
            type: Date,
            required: true
        },
        available_seats: {
            type: Number,
            required: true,
            min: 0
        },
        unit_price: {
            type: Number,
            required: true,
            min: 0
        }
    },
    { _id: false }
);

const Show = mongoose.model("Show", showSchema);
module.exports = Show;
