const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
require("dotenv").config();

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: [process.env.CLIENT_URL_1, process.env.CLIENT_URL_2],
    credentials: true,
  }),
);
app.use(cookieParser());

// auth routes
app.use("/api/auth", authRoutes);

// project routes
app.use("/api/projects", projectRoutes);

// upload routes
app.use("/api/upload", uploadRoutes);

module.exports = app;
