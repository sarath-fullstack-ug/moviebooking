const Genre = require("../models/genre.model");

/* Get all genre */
async function findAllGenres() {
    return await Genre.find();
}

module.exports = {
    findAllGenres
};
