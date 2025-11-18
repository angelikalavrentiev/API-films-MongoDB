// config/db.js
const mongoose = require("mongoose");

module.exports = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB CONNECTED");
  } catch (e) {
    console.log("DB ERROR : ", e);
  }
};
