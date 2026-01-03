const mongoose = require("mongoose");
const DB_URL = "mongodb://localhost:27017/moviesdb";

async function connectDB() {
    await mongoose.connect(DB_URL, {});

    mongoose.connection.on("connected", () => {
        console.log("Mongoose connected to the Database");
    });

    mongoose.connection.on("error", (err) => {
        console.error("Error connecting to MongoDB: ", err);
    });
}

module.exports = {
    DB_URL,
    connectDB
};
