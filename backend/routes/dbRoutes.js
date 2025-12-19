// backend/routes/dbRoutes.js
const express = require("express");
const router = express.Router();
const dbController = require("../controllers/dbController");

// POST /api/db/reset  -> бришење на сите податоци
router.post("/reset", dbController.resetDatabase);

// POST /api/db/seed  -> внесување иницијални податоци
router.post("/seed", dbController.seedDatabase);

module.exports = router;
