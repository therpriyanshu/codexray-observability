require("dotenv").config();
const express = require("express");
const app = express();
const logRoutes = require("./routes/logRoutes");
const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use("/logs", logRoutes);
app.use("/auth", authRoutes);
app.use("/report", reportRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
