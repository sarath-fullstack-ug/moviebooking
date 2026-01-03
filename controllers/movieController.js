const movieService = require("../services/movie.service");

/* GET /movies */
async function findAllMovies(req, res) {
    try {
        const filters = {
            status: req.query.status,
            title: req.query.title,
            genres: req.query.genres,
            artists: req.query.artists,
            startDate: req.query.start_date,
            endDate: req.query.end_date
        };

        const movies = await movieService.getAllMovies(filters);
        return res.status(200).json({ movies, total: movies.length });
    } catch (error) {
        console.error("Error fetching movies", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
}

/* GET /movie/:id */
async function findOne(req, res) {
    try {
        const movie = await movieService.getMovieById(req.params.id);
        if (!movie)
            return res.status(404).json({ message: "Movie not found" });

        return res.status(200).json(movie);
    } catch (error) {
        console.error("Error fetching movie:", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
}

/* GET /movies/:id/shows */
async function findShows(req, res) {
    try {
        const shows = await movieService.getShowsByMovieId(req.params.id);
        return res.status(200).json({ shows });
    } catch (error) {
        console.error("Error fetching shows:", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
}

module.exports = {
    findAllMovies,
    findOne,
    findShows
};
