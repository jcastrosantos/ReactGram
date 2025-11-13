const mongoose = require("mongoose");

// connect to MongoDB
const dbUser = process.env.DB_USER;
const dbPassword = process.env.DB_PASSWORD;

const conn = async () => {
  try {
    const dbconn = await mongoose.connect(
      `mongodb+srv://${dbUser}:${dbPassword}@cluster0.ofhfntv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
    );

    console.log("MongoDB connected successfully");
    return dbconn;
  } catch (error) {
    console.log(error);
  }
};
conn();

module.exports = conn;
