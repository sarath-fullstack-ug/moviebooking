const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
    {
        movieid: {
            type: Number,
            required: true,
            unique: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        published: {
            type: Boolean,
            default: false
        },
        released: {
            type: Boolean,
            default: false
        },
        poster_url: {
            type: String,
            required: true,
            trim: true
        },
        release_date: {
            type: Date,
            required: true
        },
        publish_date: {
            type: Date,
            required: true
        },

        /* Multiple artists */
        artists: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Artist"
            }
        ],

        /* Multiple genres */
        genres: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Genre"
            }
        ],

        duration: {
            type: Number,
            required: true
        },

        critic_rating: {
            type: Number,
            min: 0,
            max: 5
        },

        trailer_url: {
            type: String,
            required: true,
            trim: true
        },
        wiki_url: {
            type: String,
            required: true,
            trim: true
        },
        story_line: {
            type: String,
            required: true,
            trim: true
        },

        /* Multiple shows */
        shows: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Show"
            }
        ]
    },
    {
        timestamps: true
    }
);

const Movie = mongoose.model("Movie", movieSchema);
module.exports = Movie;
