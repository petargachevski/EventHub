// backend/server.js
const express = require("express");
const path = require("path");
const connectDB = require("./db");
const eventRoutes = require("./routes/eventRoutes");
const dbRoutes = require("./routes/dbRoutes");

const app = express();
const PORT = 3000;

// овозможи JSON body за API
app.use(express.json());

// поврзување со MongoDB
connectDB();

// сервисирање на статички HTML датотеки
app.use(express.static(path.join(__dirname, "..", "static")));

// REST API рути
app.use("/api/events", eventRoutes);
app.use("/api/db", dbRoutes);

// почетна страница
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "static", "index.html"));
});

// /db страница (HTML маска)
app.get("/db", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "static", "db.html"));
});

// старт на серверот
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
