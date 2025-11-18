// models/Actor.js
const mongoose = require('mongoose');

const actorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    birthdate: { type: Date, required: true },
    nationality: { type: String, required: true}
});

module.exports = mongoose.model('Actor', actorSchema);