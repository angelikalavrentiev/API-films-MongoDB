// routes/actorRoutes.js
const router = require("express").Router();
const actors = require("../controllers/actorController");

router.get('/', actors.getAllActors);
router.get('/top', actors.getTopActors);                   
router.get('/:id', actors.getActorById);  

router.post('/', actors.createActor);
router.put('/:id', actors.updateActor);
router.delete('/:id', actors.deleteActor);

module.exports = router;