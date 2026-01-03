const express = require("express");
const app = express();
const cors = require("cors");
const PORT = 8085;

app.use(express.json());
app.use(cors());

const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: false }));

const { connectDB } = require("./config/db.config"); // Import dbConfig


app.get("/", (req, res) => {
    res.json({ message: "Welcome to Upgrad Movie booking application development." });
});

const genreRouter = require("./routes/genreRoutes");
const artistRouter = require("./routes/artistRoutes");
const movieRouter = require("./routes/movieRoutes");
const userRouter = require("./routes/userRoutes");

app.use("/api/genres", genreRouter);
app.use("/api/artists", artistRouter);
app.use("/api/movies", movieRouter);
app.use("/api/auth", userRouter);

// app.get("/movies", (req, res) => {
//     res.send("All Movies Data in JSON format from Mongo DB");
// });

// app.get("/genres", (req, res) => {
//     res.send("All Genres Data in JSON format from Mongo DB");
// });

// app.get("/artists", (req, res) => {
//     res.send("All Artists Data in JSON format from Mongo DB");
// });

connectDB().then(() => {
    console.log("Connected to the database!");
    app.listen(PORT, () => {
        //  http://localhost:8085/api
        console.log(`Server is running on port ${PORT}`);
    })
}).catch(error => {
    console.error("Cannot connect to the database!", err);
    process.exit(1); // Exit the process with an error code
    // return;
});
