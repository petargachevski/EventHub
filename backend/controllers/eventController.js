// backend/controllers/eventController.js
const Event = require("../models/eventModel");

// GET /api/events  -> сите настани
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    console.error("Error fetching events", err.message);
    res.status(500).json({ message: "Грешка при читање на настаните." });
  }
};

// GET /api/events/:id  -> еден настан по ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Настанот не е пронајден." });
    }
    res.json(event);
  } catch (err) {
    console.error("Error fetching event", err.message);
    res.status(400).json({ message: "Невалидно ID или грешка при читање." });
  }
};

// POST /api/events  -> креирај нов настан
exports.createEvent = async (req, res) => {
  try {
    const { title, date, time, location, category, capacity, description } = req.body;

    // едноставна валидација
    if (!title || !date || !location || !category) {
      return res.status(400).json({ message: "Полињата title, date, location, category се задолжителни." });
    }

    const newEvent = await Event.create({
      title,
      date,
      time,
      location,
      category,
      capacity,
      description
    });

    res.status(201).json(newEvent);
  } catch (err) {
    console.error("Error creating event", err.message);
    res.status(500).json({ message: "Грешка при креирање на настан." });
  }
};

// PUT /api/events/:id  -> ажурирај постоечки настан
exports.updateEvent = async (req, res) => {
  try {
    const { title, date, time, location, category, capacity, description } = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { title, date, time, location, category, capacity, description },
      { new: true, runValidators: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: "Настанот не е пронајден." });
    }

    res.json(updatedEvent);
  } catch (err) {
    console.error("Error updating event", err.message);
    res.status(400).json({ message: "Грешка при ажурирање на настан." });
  }
};

// DELETE /api/events/:id  -> избриши настан
exports.deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Настанот не е пронајден." });
    }
    res.json({ message: "Настанот е успешно избришан." });
  } catch (err) {
    console.error("Error deleting event", err.message);
    res.status(400).json({ message: "Грешка при бришење на настан." });
  }
};

