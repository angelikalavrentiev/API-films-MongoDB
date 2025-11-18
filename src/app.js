// app.js
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
connectDB();

const app = express();
app.use(express.json());

app.use("/api/actors", require("./routes/actorRoutes"));
app.use("/api/movies", require("./routes/movieRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));

app.listen(process.env.PORT, () => console.log("server started"));