import {
  WEEKLY_CALORIE_GOAL,
  getWeeklyCalorieProgress,
} from "./weeklyCalorieProgress";

describe("getWeeklyCalorieProgress", () => {
  it("calculates progress from this week's burned calories", () => {
    expect(getWeeklyCalorieProgress(1000)).toEqual({
      calories: 1000,
      percentage: 50,
    });
  });

  it("caps progress at the weekly calorie goal", () => {
    expect(getWeeklyCalorieProgress(WEEKLY_CALORIE_GOAL + 500)).toEqual({
      calories: WEEKLY_CALORIE_GOAL + 500,
      percentage: 100,
    });
  });

  it("returns zero progress for invalid or negative calorie totals", () => {
    expect(getWeeklyCalorieProgress(Number.NaN)).toEqual({
      calories: 0,
      percentage: 0,
    });
    expect(getWeeklyCalorieProgress(-20)).toEqual({
      calories: 0,
      percentage: 0,
    });
  });
});
