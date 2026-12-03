import {
  aggregateCaloriesByCategory,
  getTotalCaloriesBurned,
} from "./workoutCalories";

describe("aggregateCaloriesByCategory", () => {
  it("estimates calories consistently from workout duration", () => {
    const calories = aggregateCaloriesByCategory([
      { category: "Legs", caloriesBurned: 240, duration: 30 },
      { category: "Yoga", caloriesBurned: 0, duration: 20 },
    ]);

    expect(calories.get("legs")).toEqual({ label: "Legs", value: 150 });
    expect(calories.get("yoga")).toEqual({ label: "Yoga", value: 100 });
  });

  it("combines calories for repeated sessions in a category", () => {
    const calories = aggregateCaloriesByCategory([
      { category: "Yoga", caloriesBurned: 0, duration: 20 },
      { category: " yoga ", caloriesBurned: 50, duration: 10 },
    ]);

    expect(calories.get("yoga")).toEqual({ label: "Yoga", value: 150 });
  });

  it("totals this week's calorie estimates from workout duration", () => {
    expect(
      getTotalCaloriesBurned([
        { caloriesBurned: 200, duration: 30 },
        { caloriesBurned: 0, duration: 20 },
      ])
    ).toBe(250);
  });
});
