
const mongoose = require("mongoose");

const artistSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            required: true,
            unique: true
        },
        artistid: {
            type: Number,
            required: true,
            unique: true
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
        wiki_url: {
            type: String,
            required: true,
            trim: true
        },
        profile_url: {
            type: String,
            required: true,
            trim: true
        },
        // movies: [{
        //     type: mongoose.Schema.Types.ObjectId,
        //     ref: "Movie"
        // }]
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

/* Virtual populate */
artistSchema.virtual("movies", {
    ref: "Movie",
    localField: "_id",
    foreignField: "artists"
});

const Artist = mongoose.model("Artist", artistSchema);
module.exports = Artist;

