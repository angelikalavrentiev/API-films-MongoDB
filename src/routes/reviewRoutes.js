// routes/reviewRoutes.js
const router = require("express").Router();
const reviews = require("../controllers/reviewController");

router.get('/', reviews.getReviewsByMovie); 
router.get('/:film', reviews.getAverageRating);       

router.post('/', reviews.createReview);
router.delete('/:id', reviews.deleteReview);

module.exports = router;