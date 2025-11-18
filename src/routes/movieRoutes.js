// routes/movieRoutes.js
const router = require("express").Router();
const movies = require("../controllers/movieController");

router.get('/', movies.getAllMovies);
router.get('/search', movies.searchMovies);
router.get('/top-rated', movies.getTopRated);
router.get('/:id', movies.getMovieById);
router.get('/:genre', movies.getMoviesByGenre);
router.get('/:yearmin/:yearmax', movies.getMoviesByYearRange);

router.post('/', movies.createMovie);
router.put('/:id', movies.updateMovie);
router.delete('/:id', movies.deleteMovie);

module.exports = router;