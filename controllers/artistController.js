const artistService = require('../services/artist.service');

async function findAllArtists(req, res) {
    try {
        const artists = await artistService.findAllArtists();
        return res.status(201).json(artists);
    } catch (error) {
        console.error("Error fetching artists", error);
        return res.status(500)
            .json({
                error: "Internal Server Error"
            });
    }
}

module.exports = {
    findAllArtists
};