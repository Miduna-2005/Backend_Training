const express = require("express");
const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/students", studentRoutes);

// Server start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
