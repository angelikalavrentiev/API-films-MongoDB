// models/Movie.js
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    year: { type: Number, required: true, min: [1800], max: [2100] },
    genre: { type: String, required: true},
    duration: { type: Number, required: true },
    actors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Actor', required: false }]
});

module.exports = mongoose.model('Movie', movieSchema);