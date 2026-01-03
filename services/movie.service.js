const Movie = require("../models/movie.model");
const Genre = require("../models/genre.model");
const Artist = require("../models/artist.model");

/* GET /movies with filters */
async function getAllMovies(filters) {
    const query = {};

    /* Status filter */
    if (filters.status === "PUBLISHED") query.published = true;
    if (filters.status === "RELEASED") query.released = true;

    /* Title filter */
    if (filters.title) {
        query.title = { $regex: filters.title, $options: "i" };
    }

    /* Date filter */
    if (filters.startDate || filters.endDate) {
        query.release_date = {};
        if (filters.startDate)
            query.release_date.$gte = new Date(filters.startDate);
        if (filters.endDate)
            query.release_date.$lte = new Date(filters.endDate);
    }

    /* Genre filter (name → ObjectId) */
    if (filters.genres) {
        const genreDocs = await Genre.find({
            genre: { $in: filters.genres.split(",") }
        });

        query.genres = {
            $in: genreDocs.map(g => g._id)
        };
    }

    /* Artist filter (name → ObjectId) */
    if (filters.artists) {
        const artistDocs = await Artist.find({
            first_name: { $in: filters.artists.split(",") }
        });

        query.artists = {
            $in: artistDocs.map(a => a._id)
        };
    }

    const movies = await Movie.find(query)
        // .populate({
        //     path: "artists",
        //     select: "artistid first_name last_name profile_url"
        // })
        .populate({
            path: "genres",
            select: "genreid genre"
        })
        .populate({
            path: "shows",
            select: "showid language show_timing unit_price theatre"
        });

    return movies.map(movie => {
        const obj = movie.toObject();

        return {
            ...obj,
            genres: obj.genres.map(g => g.genre) // ✅ string array
        };
    });

}

/* GET /movie/:id */
async function getMovieById(movieId) {
    const movie = await Movie.findOne({ movieid: movieId })
        // .populate({
        //     path: "artists",
        //     select: "id artistid first_name last_name profile_url"
        // })
        .populate({
            path: "genres",
            select: "genreid genre"
        })
        .populate({
            path: "shows",
            select: "showid language show_timing unit_price theatre"
        });

    if (!movie) return null;

    let obj = movie.toObject();

    const formattedMovie = {
        ...obj,
        genres: obj.genres.map(g => g.genre), // string array
        artists: obj.artists.map(a => ({
            id: a.artistid, // expose id
            artistid: a.artistid,
            first_name: a.first_name,
            last_name: a.last_name,
            wiki_url: a.wiki_url,
            profile_url: a.profile_url
        }))
    };
    // console.log(formattedMovie);
    return formattedMovie;
}

/* GET /movies/:id/shows */
async function getShowsByMovieId(movieId) {
    const movie = await Movie.findOne({ movieid: movieId })
        .populate("shows");

    return movie ? movie.shows : [];
}

module.exports = {
    getAllMovies,
    getMovieById,
    getShowsByMovieId
};
