import {
  formatWorkoutForApi,
  getWorkoutDisplayName,
  getWorkoutDistance,
} from "./workoutFormat";

describe("workout format compatibility", () => {
  it("converts cardio details to the hosted API's accepted workout format", () => {
    expect(
      formatWorkoutForApi(
        "#Cardio\n-Treadmill Run\n-1 session\n-5 km\n-30 min"
      )
    ).toBe(
      "#Cardio\n-Treadmill Run (5 km)\n-1 sets X 1 reps\n-1 kg\n-30 min"
    );
  });

  it("leaves strength workouts unchanged", () => {
    const workout = "#Legs\n-Back Squat\n-5 sets X 15 reps\n-30 kg\n-10 min";
    expect(formatWorkoutForApi(workout)).toBe(workout);
  });

  it("recovers cardio distance and a clean title from legacy API responses", () => {
    const workout = { workoutName: "Treadmill Run (5 km)" };
    expect(getWorkoutDistance(workout)).toBe(5);
    expect(getWorkoutDisplayName(workout)).toBe("Treadmill Run");
  });
});
