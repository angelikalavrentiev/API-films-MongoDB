// controllers/reviewController.js
const Review = require("../models/Review");
const Movie = require("../models/Movie");

exports.getReviewsByMovie = async (req, res) => {
    const movieId = req.query.movie;
    const reviews = await Review.find({ movie: movieId });
    res.json(reviews);
};

exports.createReview = async (req, res) => {
    const review = await Review.create(req.body);
    res.status(201).json(review);
};

exports.deleteReview = async (req, res) => {
    const review = await Review.findByIdAndDelete(req.params.id);
    res.json({ review,  message: "Review supprimée" });

};

exports.getAverageRating = async (req, res) => {
    const filmId = req.params.film;

    const result = await Review.aggregate([
      { $match: { movie: filmId } },
      { $group: { _id: "$movie", avgRating: { $avg: "$rating" } } }
    ]);

    if (result.length === 0)
      return res.json({ film: filmId, avgRating: 0 });

    res.json(result[0]);
};
