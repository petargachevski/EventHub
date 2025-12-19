// backend/routes/eventRoutes.js
const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");

// CRUD рути за Event

// сите настани
router.get("/", eventController.getAllEvents);

// еден настан по ID
router.get("/:id", eventController.getEventById);

// креирај настан
router.post("/", eventController.createEvent);

// ажурирај настан
router.put("/:id", eventController.updateEvent);

// избриши настан
router.delete("/:id", eventController.deleteEvent);

module.exports = router;
