const ESTIMATED_CALORIES_PER_MINUTE = 5;

export const getWorkoutCalories = (workout) => {
  const duration = Number(workout.duration);
  return Number.isFinite(duration) && duration > 0
    ? duration * ESTIMATED_CALORIES_PER_MINUTE
    : 0;
};

export const getTotalCaloriesBurned = (workouts = []) =>
  workouts.reduce((total, workout) => total + getWorkoutCalories(workout), 0);

export const aggregateCaloriesByCategory = (workouts = []) => {
  const caloriesByCategory = new Map();

  workouts.forEach((workout) => {
    const category = String(workout.category || "").trim();
    if (!category) return;

    const calories = getWorkoutCalories(workout);
    const key = category.toLowerCase();
    const existing = caloriesByCategory.get(key);

    caloriesByCategory.set(key, {
      label: existing?.label || category,
      value: (existing?.value || 0) + calories,
    });
  });

  return caloriesByCategory;
};
