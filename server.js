require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// =====================
// MIDDLEWARE
// =====================
app.use(cors());
app.use(express.json());

// 🔥 PENTING: untuk HTML kamu (dashboard, average, dll)
app.use(express.static("public"));

// =====================
// CONNECT MONGODB
// =====================
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB CONNECTED OK");
})
.catch((err) => {
    console.log("MongoDB ERROR:", err.message);
});

// =====================
// MODEL
// =====================
const Report = require("./models/Report");

// =====================
// ROUTE TEST
// =====================
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// =====================
// GET ALL DATA
// =====================
app.get("/api/reports", async (req, res) => {
    try {
        const data = await Report.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// =====================
// CREATE DATA
// =====================
app.post("/api/reports", async (req, res) => {
    try {
        const newData = new Report(req.body);
        await newData.save();
        res.json(newData);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// =====================
// UPDATE DATA
// =====================
app.put("/api/reports/:id", async (req, res) => {
    try {
        const updated = await Report.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// =====================
// DELETE DATA (optional)
// =====================
app.delete("/api/reports/:id", async (req, res) => {
    try {
        await Report.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// =====================
// UPLOAD FOTO (WAJIB ADA)
// =====================
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

app.post("/api/upload/:id", upload.single("photo"), async (req, res) => {
    try {
        const filePath = "/uploads/" + req.file.filename;

        const updated = await Report.findByIdAndUpdate(
            req.params.id,
            { photo: filePath },
            { new: true }
        );

        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// =====================
// START SERVER (DEPLOY SAFE)
// =====================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});