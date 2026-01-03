const genreService = require('../services/genre.service');

async function findAllGenres(req, res) {
    try {
        const genres = await genreService.findAllGenres();
        return res.status(201).json({ genres });
    } catch (error) {
        console.error("Error fetching genres", error);
        return res.status(500)
            .json({
                error: "Internal Server Error"
            });
    }
}


module.exports = {
    findAllGenres
};