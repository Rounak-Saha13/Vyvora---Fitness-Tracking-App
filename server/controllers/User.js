import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { createError } from "../error.js";
import User from "../models/User.js";
import Workout from "../models/Workout.js";
import Tutorial from "../models/Tutorials.js";

dotenv.config();

const toPublicUser = (user) => {
  const publicUser = user.toObject();
  delete publicUser.password;
  return publicUser;
};

export const UserRegister = async (req, res, next) => {
  try {
    const { email, password, name, img } = req.body;

    // Check if the email is in use
    const existingUser = await User.findOne({ email }).exec();
    if (existingUser) {
      return next(createError(409, "Email is already in use."));
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      img,
    });
    const createdUser = await user.save();
    const token = jwt.sign({ id: createdUser._id }, process.env.JWT, {
      expiresIn: "9999 years",
    });
    return res.status(200).json({ token, user: toPublicUser(createdUser) });
  } catch (error) {
    return next(error);
  }
};

export const UserLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    // Check if user exists
    if (!user) {
      return next(createError(404, "User not found"));
    }
    console.log(user);
    // Check if password is correct
    const isPasswordCorrect = await bcrypt.compareSync(password, user.password);
    if (!isPasswordCorrect) {
      return next(createError(403, "Incorrect password"));
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT, {
      expiresIn: "9999 years",
    });

    return res.status(200).json({ token, user: toPublicUser(user) });
  } catch (error) {
    return next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return next(createError(404, "User not found"));
    }

    const { name, img, currentPassword, newPassword } = req.body;

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return next(createError(400, "Name cannot be empty"));
      }
      user.name = name.trim();
    }

    if (img !== undefined) {
      if (img !== null && typeof img !== "string") {
        return next(createError(400, "Profile image must be a URL"));
      }

      const imageUrl = typeof img === "string" ? img.trim() : "";
      if (imageUrl) {
        let parsedImageUrl;
        try {
          parsedImageUrl = new URL(imageUrl);
        } catch {
          return next(createError(400, "Enter a valid profile image URL"));
        }

        if (!["http:", "https:"].includes(parsedImageUrl.protocol)) {
          return next(createError(400, "Profile image URL must use HTTP or HTTPS"));
        }
      }
      user.img = imageUrl || null;
    }

    if (currentPassword !== undefined || newPassword !== undefined) {
      if (
        typeof currentPassword !== "string" ||
        typeof newPassword !== "string" ||
        !currentPassword ||
        !newPassword
      ) {
        return next(createError(400, "Enter your current and new passwords"));
      }

      if (newPassword.length < 8) {
        return next(createError(400, "New password must be at least 8 characters"));
      }

      const isCurrentPasswordCorrect = await bcrypt.compare(
        currentPassword,
        user.password
      );
      if (!isCurrentPasswordCorrect) {
        return next(createError(403, "Current password is incorrect"));
      }

      user.password = await bcrypt.hash(newPassword, 10);
    }

    await user.save();

    return res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        img: user.img,
        age: user.age,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getUserDashboard = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const user = await User.findById(userId);
    if (!user) {
      return next(createError(404, "User not found"));
    }

    const currentDateFormatted = new Date();
    const startToday = new Date(
      currentDateFormatted.getFullYear(),
      currentDateFormatted.getMonth(),
      currentDateFormatted.getDate()
    );
    const endToday = new Date(
      currentDateFormatted.getFullYear(),
      currentDateFormatted.getMonth(),
      currentDateFormatted.getDate() + 1
    );

    //calculte total calories burnt
    const totalCaloriesBurnt = await Workout.aggregate([
      { $match: { user: user._id, date: { $gte: startToday, $lt: endToday } } },
      {
        $group: {
          _id: null,
          totalCaloriesBurnt: { $sum: "$caloriesBurned" },
        },
      },
    ]);

    //Calculate total no of workouts
    const totalWorkouts = await Workout.countDocuments({
      user: userId,
      date: { $gte: startToday, $lt: endToday },
    });

    //Calculate average calories burnt per workout
    const avgCaloriesBurntPerWorkout =
      totalCaloriesBurnt.length > 0
        ? totalCaloriesBurnt[0].totalCaloriesBurnt / totalWorkouts
        : 0;

    // Fetch category of workouts
    const categoryCalories = await Workout.aggregate([
      { $match: { user: user._id, date: { $gte: startToday, $lt: endToday } } },
      {
        $group: {
          _id: "$category",
          totalCaloriesBurnt: { $sum: "$caloriesBurned" },
        },
      },
    ]);

    //Format category data for pie chart

    const pieChartData = categoryCalories.map((category, index) => ({
      id: index,
      value: category.totalCaloriesBurnt,
      label: category._id,
    }));

    const weeks = [];
    const caloriesBurnt = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(
        currentDateFormatted.getTime() - i * 24 * 60 * 60 * 1000
      );
      weeks.push(`${date.getDate()}th`);

      const startOfDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      );
      const endOfDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate() + 1
      );

      const weekData = await Workout.aggregate([
        {
          $match: {
            user: user._id,
            date: { $gte: startOfDay, $lt: endOfDay },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
            totalCaloriesBurnt: { $sum: "$caloriesBurned" },
          },
        },
        {
          $sort: { _id: 1 }, // Sort by date in ascending order
        },
      ]);

      caloriesBurnt.push(
        weekData[0]?.totalCaloriesBurnt ? weekData[0]?.totalCaloriesBurnt : 0
      );
    }

    return res.status(200).json({
      totalCaloriesBurnt:
        totalCaloriesBurnt.length > 0
          ? totalCaloriesBurnt[0].totalCaloriesBurnt
          : 0,
      totalWorkouts: totalWorkouts,
      avgCaloriesBurntPerWorkout: avgCaloriesBurntPerWorkout,
      totalWeeksCaloriesBurnt: {
        weeks: weeks,
        caloriesBurned: caloriesBurnt,
      },
      pieChartData: pieChartData,
    });
  } catch (err) {
    next(err);
  }
};

export const getWorkoutsByDate = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const user = await User.findById(userId);
    let date = req.query.date ? new Date(req.query.date) : new Date();
    if (!user) {
      return next(createError(404, "User not found"));
    }
    const startOfDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    const endOfDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() + 1
    );

    const todaysWorkouts = await Workout.find({
      user: userId,
      date: { $gte: startOfDay, $lt: endOfDay },
    });
    const totalCaloriesBurnt = todaysWorkouts.reduce(
      (total, workout) => total + workout.caloriesBurned,
      0
    );

    return res.status(200).json({ todaysWorkouts, totalCaloriesBurnt });
  } catch (err) {
    next(err);
  }
};

export const addWorkout = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const { workoutString } = req.body;
    if (!workoutString) {
      return next(createError(400, "Workout string is missing"));
    }

    const lines = workoutString
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length < 5 || !lines[0].startsWith("#")) {
      return next(createError(400, "Please enter the workout in the proper format."));
    }

    const blocks = [];
    let currentBlock = [];

    for (const line of lines) {
      if (line.startsWith("#")) {
        if (currentBlock.length > 0) blocks.push(currentBlock);
        currentBlock = [line];
      } else {
        currentBlock.push(line);
      }
    }
    if (currentBlock.length > 0) blocks.push(currentBlock);

    const parsedWorkouts = [];

    for (const [index, block] of blocks.entries()) {
      if (block.length < 5) {
        return next(
          createError(
            400,
            `Workout block ${index + 1} is missing required lines.`
          )
        );
      }

      const category = block[0].substring(1).trim();
      const workoutDetails = parseWorkoutLine(block, category);
      if (!workoutDetails) {
        return next(createError(400, "Please enter in proper format."));
      }
      parsedWorkouts.push({ ...workoutDetails, category });
    }

    for (const workout of parsedWorkouts) {
      workout.caloriesBurned = parseFloat(calculateCaloriesBurnt(workout));
      await Workout.create({ ...workout, user: userId });
    }

    return res.status(201).json({
      message: "Workouts added successfully",
      workouts: parsedWorkouts,
    });
  } catch (err) {
    next(err);
  }
};

// Function to parse workout details from a line
const parseWorkoutLine = (parts, category) => {
  const details = {};
  const normalized = parts.map((part) => part.trim());
  if (normalized.length >= 5) {
    details.workoutName = normalized[1].substring(1).trim();

    if (category.toLowerCase() === "cardio") {
      const sessionLine = normalized.find((line) =>
        /\b(sessions?|sets?)\b/i.test(line)
      );
      const distanceLine = normalized.find((line) => /\bkm\b/i.test(line));
      const durationLine = normalized.find((line) => /\bmin\b/i.test(line));
      const sessionText = sessionLine?.substring(1).trim();
      const sessionMatch =
        sessionText?.match(/^(\d+(?:\.\d+)?)\s*sessions?\b/i) ||
        sessionText?.match(
          /^(\d+(?:\.\d+)?)\s*sets?\s*(?:[xX]|\s+)\s*\d+\s*reps?\b/i
        );
      const distanceMatch = distanceLine?.match(/(\d+(?:\.\d+)?)\s*km\b/i);
      const durationMatch = durationLine
        ?.substring(1)
        .trim()
        .match(/^(\d+(?:\.\d+)?)\s*min\b/i);

      if (!sessionMatch || !distanceMatch || !durationMatch) {
        return null;
      }

      details.sets = parseFloat(sessionMatch[1]);
      details.reps = 1;
      details.weight = 0;
      details.distance = parseFloat(distanceMatch[1]);
      details.duration = parseFloat(durationMatch[1]);
      return details;
    }

    const weightLine = normalized.find((line) => line.toLowerCase().includes("kg"));
    const durationLine = normalized.find((line) => line.toLowerCase().includes("min"));
    const setsLine = normalized.find((line) => line.toLowerCase().includes("set"));
    const repsLine = normalized.find((line) => line.toLowerCase().includes("rep"));

    if (!weightLine || !durationLine || !setsLine) {
      return null;
    }

    const weightMatch = weightLine.substring(1).trim().match(/^(\d+(?:\.\d+)?)/);
    const durationMatch = durationLine.substring(1).trim().match(/^(\d+(?:\.\d+)?)/);

    if (!weightMatch || !durationMatch) {
      return null;
    }

    let sets = null;
    let reps = null;

    const setsText = setsLine.substring(1).trim();
    if (repsLine && repsLine !== setsLine) {
      const setsMatch = setsText.match(/^(\d+)/);
      const repsMatch = repsLine.substring(1).trim().match(/^(\d+)/);
      sets = setsMatch?.[1];
      reps = repsMatch?.[1];
    } else {
      const combinedMatch = setsText.match(/(\d+)\s*sets?\s*(?:[xX]|\s+)\s*(\d+)\s*reps?/i);
      sets = combinedMatch?.[1];
      reps = combinedMatch?.[2];
    }

    if (!sets || !reps) {
      return null;
    }

    details.sets = parseInt(sets);
    details.reps = parseInt(reps);
    details.weight = parseFloat(weightMatch[1]);
    details.duration = parseFloat(durationMatch[1]);

    return details;
  }
  return null;
};

// Function to calculate calories burnt for a workout
const calculateCaloriesBurnt = (workoutDetails) => {
  const durationInMinutes = parseFloat(workoutDetails.duration);
  const estimatedCaloriesPerMinute = 5;
  return durationInMinutes * estimatedCaloriesPerMinute;
};

export const getTutorials = async (req, res, next) => {
  try {
    const tutorials = await Tutorial.find();
    return res.status(200).json({ tutorials });
  } catch (error) {
    next(error);
  }
};

export const addTutorial = async (req, res, next) => {
  try {
    const tutorial = await Tutorial.create(req.body);
    return res.status(201).json({ tutorial });
  } catch (error) {
    next(error);
  }
};

export const updateTutorial = async (req, res, next) => {
  try {
    const tutorial = await Tutorial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!tutorial) return next(createError(404, "Tutorial not found"));
    return res.status(200).json({ tutorial });
  } catch (error) {
    next(error);
  }
};

export const deleteTutorial = async (req, res, next) => {
  try {
    const tutorial = await Tutorial.findByIdAndDelete(req.params.id);
    if (!tutorial) return next(createError(404, "Tutorial not found"));
    return res.status(200).json({ message: "Tutorial deleted successfully" });
  } catch (error) {
    next(error);
  }
};