const mongoose = require("mongoose");


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.live_mongo_url);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("error occured", error);
  }
};
module.exports = connectDB;
