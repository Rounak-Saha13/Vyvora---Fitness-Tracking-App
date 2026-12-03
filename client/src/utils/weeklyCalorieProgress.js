export const WEEKLY_CALORIE_GOAL = 2000;

export const getWeeklyCalorieProgress = (caloriesBurned) => {
  const calories =
    Number.isFinite(caloriesBurned) && caloriesBurned > 0 ? caloriesBurned : 0;

  return {
    calories,
    percentage: Math.min(
      100,
      Math.round((calories / WEEKLY_CALORIE_GOAL) * 100)
    ),
  };
};
