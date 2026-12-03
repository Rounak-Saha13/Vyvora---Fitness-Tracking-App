export const formatWorkoutForApi = (workoutString) => {
  const lines = workoutString
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const category = lines[0]?.replace(/^#/, "").trim();
  if (category?.toLowerCase() !== "cardio") return workoutString;

  const workoutName = lines[1]?.replace(/^-/, "").trim();
  const sessions = lines
    .find((line) => /\bsessions?\b/i.test(line))
    ?.match(/^-\s*(\d+(?:\.\d+)?)\s*sessions?\b/i)?.[1];
  const distance = lines
    .find((line) => /\bkm\b/i.test(line))
    ?.match(/^-\s*(\d+(?:\.\d+)?)\s*km\b/i)?.[1];
  const duration = lines
    .find((line) => /\bmin\b/i.test(line))
    ?.match(/^-\s*(\d+(?:\.\d+)?)\s*min\b/i)?.[1];

  if (!workoutName || !sessions || !distance || !duration) {
    return workoutString;
  }

  return [
    `#${category}`,
    `-${workoutName} (${distance} km)`,
    `-${sessions} sets X 1 reps`,
    "-1 kg",
    `-${duration} min`,
  ].join("\n");
};

export const getWorkoutDistance = (workout) => {
  if (Number.isFinite(Number(workout?.distance))) {
    return Number(workout.distance);
  }

  const match = workout?.workoutName?.match(/\((\d+(?:\.\d+)?)\s*km\)\s*$/i);
  return match ? Number(match[1]) : 0;
};

export const getWorkoutDisplayName = (workout) =>
  workout?.workoutName?.replace(/\s*\(\d+(?:\.\d+)?\s*km\)\s*$/i, "") || "";
