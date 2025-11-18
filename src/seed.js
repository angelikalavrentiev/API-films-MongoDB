const mongoose = require("mongoose");
const Actor = require("./models/Actor");
const Movie = require("./models/Movie");
const Review = require("./models/Review");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/films")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

async function seed() {
    // supprimer les collections existantes
  await Review.deleteMany({});
  await Movie.deleteMany({});
  await Actor.deleteMany({});

  // actors
  const actors = await Actor.insertMany([
    { name: "Keanu Reeves", birthdate: "1964-09-02", nationality: "Canadian" },
    { name: "Carrie-Anne Moss", birthdate: "1967-08-21", nationality: "Canadian" },
    { name: "Laurence Fishburne", birthdate: "1961-07-30", nationality: "American" },
    { name: "Tom Hanks", birthdate: "1956-07-09", nationality: "American" },
    { name: "Leonardo DiCaprio", birthdate: "1974-11-11", nationality: "American" }
  ]);

  // movies
  const movies = await Movie.insertMany([
    { title: "The Matrix", year: 1999, genre: "Sci-Fi", duration: 136, actors: [actors[0]._id, actors[1]._id, actors[2]._id] },
    { title: "Forrest Gump", year: 1994, genre: "Drama", duration: 142, actors: [actors[3]._id] },
    { title: "Inception", year: 2010, genre: "Sci-Fi", duration: 148, actors: [actors[4]._id] }
  ]);

  // reviews
  await Review.insertMany([
    { movie: movies[0]._id, author: "John", rating: 9, comment: "Excellent film" },
    { movie: movies[0]._id, author: "Alice", rating: 8, comment: "Très bon" },
    { movie: movies[1]._id, author: "Bob", rating: 10, comment: "Emouvant" },
    { movie: movies[2]._id, author: "Charlie", rating: 9, comment: "Visuellement superbe" }
  ]);

  console.log("Seed completed");
  process.exit();
}

seed();
