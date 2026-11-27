// Task 5: a real backend endpoint that replaces the static students.json file.
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Student records returned by the API. In production these would come from a database.
const students = [
    { id: 101, name: "Aarav", course: "B.Tech CSE" },
    { id: 102, name: "Meera", course: "B.Tech IT" },
    { id: 103, name: "Kabir", course: "B.Tech CSE" }
];

// Serve the frontend (index.html, style.css, app.js, students.xml) from public/.
app.use(express.static(path.join(__dirname, "public")));

// GET /api/students returns the same shape as students.json: { "students": [...] }
app.get("/api/students", (req, res) => {
    res.json({ students });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
