const express = require("express");
const workoutController = require("../../controllers/workoutController");
const recordController = require("../../controllers/recordController");
const router = express.Router();

router.get("/", workoutController.getAllWorkouts);

router.get("/:workoutId", workoutController.getOneWorkout);

router.post("/", workoutController.createNewWorkout);

router.patch("/:workoutId", workoutController.updatedOneWorkout);

router.delete("/:workoutId", workoutController.deleteOneWorkout);

router.get("/:workoutId/records", recordController.getRecordsForWorkout);

module.exports = router;