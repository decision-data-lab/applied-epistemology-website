const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// save data to file
app.post("/api/life-inventory", (req, res) => {
    const data = req.body;

    fs.appendFile("data.json", JSON.stringify(data) + "\n", err => {
        if (err) {
            return res.status(500).json({ error: "Failed to save" });
        }
        res.json({ message: "Saved" });
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));

app.post("/api/iq", (req, res) => {
    const data = req.body;

    fs.appendFile("iq-data.json", JSON.stringify(data) + "\n", err => {
        if (err) {
            return res.status(500).json({ error: "Failed" });
        }
        res.json({ message: "Saved" });
    });
});