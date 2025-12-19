// backend/controllers/dbController.js
const Event = require("../models/eventModel");

// POST /api/db/reset  -> бришење на сите настани
exports.resetDatabase = async (req, res) => {
  try {
    await Event.deleteMany({});
    res.send("✅ Сите настани се избришани од базата.");
  } catch (err) {
    console.error("Грешка при бришење на базата", err.message);
    res.status(500).send("❌ Грешка при бришење на базата.");
  }
};

// POST /api/db/seed  -> внесување иницијални пример настани
exports.seedDatabase = async (req, res) => {
  try {
    const sampleEvents = [
      {
        title: "Tech Meetup Skopje",
        date: "2025-06-25",
        time: "18:00",
        location: "Скопје",
        category: "Технологија",
        capacity: 50,
        description: "Настан посветен на веб програмирање и модерни технологии."
      },
      {
        title: "Web Development Workshop",
        date: "2025-06-30",
        time: "17:00",
        location: "Онлајн",
        category: "Образование",
        capacity: 100,
        description: "Онлајн работилница за HTML, CSS и JavaScript."
      }
    ];

    await Event.insertMany(sampleEvents);
    res.send("✅ Внесени се иницијални (пример) настани во базата.");
  } catch (err) {
    console.error("Грешка при seed на базата", err.message);
    res.status(500).send("❌ Грешка при внесување на иницијални податоци.");
  }
};
