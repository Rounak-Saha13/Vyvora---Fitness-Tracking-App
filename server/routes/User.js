import express from "express";
import {
  UserLogin,
  UserRegister,
  updateUserProfile,
  addWorkout,
  getUserDashboard,
  getWorkoutsByDate,
  getTutorials,
  addTutorial,
  deleteTutorial,
  updateTutorial,
} from "../controllers/User.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/signup", UserRegister);
router.post("/signin", UserLogin);
router.put("/profile", verifyToken, updateUserProfile);

router.get("/dashboard", verifyToken, getUserDashboard);
router.get("/workout", verifyToken, getWorkoutsByDate);
router.post("/workout", verifyToken, addWorkout);

// Tutorials
router.get("/tutorials", verifyToken, getTutorials);
router.post("/tutorials", verifyToken, addTutorial);
router.put("/tutorials/:id", verifyToken, updateTutorial);
router.delete("/tutorials/:id", verifyToken, deleteTutorial)

export default router;
