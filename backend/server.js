// server.js or index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const restaurantRoutes = require("./routes/restaurantRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/swiggy", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use("/api/restaurants", restaurantRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
