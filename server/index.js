import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./routes/User.js";
import Workout from "./models/Workout.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/api/user/", UserRoutes);
// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello MERN Stack Developers",
  });
});

const removeLegacyWorkoutNameIndex = async () => {
  const db = mongoose.connection.db;
  const collectionName = Workout.collection.collectionName;
  const collections = await db
    .listCollections({ name: collectionName }, { nameOnly: true })
    .toArray();

  if (collections.length === 0) return;

  const collection = db.collection(collectionName);
  const workoutNameIndex = (await collection.indexes()).find(
    (index) =>
      index.name === "workoutName_1" &&
      index.unique === true &&
      index.key &&
      index.key.workoutName === 1
  );

  if (workoutNameIndex) {
    await collection.dropIndex(workoutNameIndex.name);
    console.log("Removed legacy unique index on workoutName");
  }
};

const connectDB = async () => {
  mongoose.set("strictQuery", true);
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("Connected to Mongo DB");
  await removeLegacyWorkoutNameIndex();
};

const startServer = async () => {
  try {
    await connectDB();
    app.listen(8080, () => console.log("Server started on port 8080"));
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
