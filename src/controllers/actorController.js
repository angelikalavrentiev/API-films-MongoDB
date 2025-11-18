// controllers/actorController.js
const Actor = require("../models/Actor");
const Movie = require("../models/Movie");

exports.getAllActors = async (req,res) => {
  const actors = await Actor.find();
  res.json(actors);
};

exports.getTopActors = async (req,res) => {
    const result = await Movie.aggregate([
      { $unwind: "$actors" },
      {
        $group: {
          _id: "$actors",
          moviesCount: { $sum: 1 }
        }
      },
      { $sort: { moviesCount: -1 } },
      { $limit: 2 },
      {
        $lookup: {
          from: "actors",
          localField: "_id",
          foreignField: "_id",
          as: "actor"
        }
      },
      { $unwind: "$actor" }
    ]);

    res.json(result);
};

exports.getActorById = async (req,res) => {
  const actor = await Actor.findById(req.params.id);
  const movies = await Movie.find({ actors: actor._id });
  res.json({actor, movies});
};

exports.createActor = async (req,res) => {
  const actor = await Actor.create(req.body);
  res.status(201).json(actor);
};

exports.updateActor = async (req,res) => {
  const actor = await Actor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(201).json(actor);
};

exports.deleteActor = async (req,res) => {
  const actor = await Actor.findByIdAndDelete(req.body);
  res.status(201).json(actor, { message: "Acteur supprimé" });
};