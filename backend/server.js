const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

const MONGO_URL =
  process.env.MONGO_URL ||
  "mongodb://admin:admin123@project-mongodb:27017/?authSource=admin";

const client = new MongoClient(MONGO_URL);

app.get("/", (req, res) => {
  res.send("Welcome to DevOps Three Tier Application!");
});

app.get("/users", async (req, res) => {
  try {
    const database = client.db(process.env.MONGO_DATABASE || "devops_project");
    const users = database.collection("users");

    const result = await users.find({}).toArray();

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  try {
    await client.connect();
    console.log("Connected to MongoDB successfully!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

startServer();
