require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const swaggerUI = require("swagger-ui-express");
const swaggerSpec=require("./docs/swagger");

const app = express();
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

//swagger route
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.get("/", (req, res) => {
    res.send("Day 5 swagger API Routing");
});

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});