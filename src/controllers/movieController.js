// controllers/movieController.js
const Movie = require("../models/Movie");
const Actor = require("../models/Actor");

exports.getAllMovies = async (req,res) => {
  const movies = await Movie.find().populate("actors");
  res.json(movies);
};

exports.getMovieById = async (req,res) => {
  const movie = await Movie.findById(req.params.id).populate('actors');
  res.json(movie);
};

exports.createMovie = async (req,res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json(movie);
};

exports.updateMovie = async (req,res) => {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(201).json(movie);
};

exports.deleteMovie = async (req,res) => {
  const movie = await Movie.findByIdAndDelete(req.body);
  await Review.deleteMany({ movie: movie._id });
  res.status(201).json(movie, { message: "Film et reviews associées supprimés" });
};

exports.searchMovies = async (req, res) => {
    const q = req.query.q || "";
    const movies = await Movie.find({
      title: { $regex: q, $options: "i" }
    });

    res.json(movies);
};

exports.getTopRated = async (req, res) => {
    const result = await Review.aggregate([
      {
        $group: {
          _id: "$movie",
          avgRating: { $avg: "$rating" }
        }
      },
      { $sort: { avgRating: -1 } },
      {
        $lookup: {
          from: "movies",
          localField: "_id",
          foreignField: "_id",
          as: "movie"
        }
      },
      { $unwind: "$movie" }
    ]);

    res.json(result);
};

exports.getMoviesByGenre = async (req, res) => {
    const movies = await Movie.find({ genre: req.params.genre });
    res.json(movies);
};

exports.getMoviesByYearRange = async (req, res) => {
    const { yearmin, yearmax } = req.params;

    const movies = await Movie.find({
      year: {
        $gte: Number(yearmin),
        $lte: Number(yearmax)
      }
    });

    res.json(movies);
};