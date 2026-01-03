const Artist = require("../models/artist.model");

/* Get all genre */
async function findAllArtists() {
    return await Artist.find()
        .populate("movies");
}

module.exports = {
    findAllArtists
};
