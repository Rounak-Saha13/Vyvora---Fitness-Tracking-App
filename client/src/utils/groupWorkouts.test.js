import { groupWorkouts } from "./groupWorkouts";

describe("groupWorkouts", () => {
  it("combines repeated same-day exercises while retaining summed activity totals", () => {
    const workouts = [
      {
        _id: "first",
        date: "2026-12-02T09:00:00",
        category: "Legs",
        workoutName: "Back Squat",
        sets: 3,
        reps: 10,
        weight: 20,
        duration: 15,
        caloriesBurned: 75,
      },
      {
        _id: "second",
        date: "2026-12-02T18:00:00",
        category: " legs ",
        workoutName: "back squat ",
        sets: 2,
        reps: 12,
        weight: 25,
        duration: 10,
        caloriesBurned: 60,
      },
    ];

    const groups = groupWorkouts(workouts);

    expect(groups).toHaveLength(1);
    expect(groups[0].totals).toEqual({
      sessions: 2,
      sets: 5,
      reps: 54,
      duration: 25,
      calories: 135,
      maxWeight: 25,
    });
    expect(workouts.map(({ _id }) => _id)).toEqual(["first", "second"]);
  });

  it("keeps different exercises or dates in separate groups", () => {
    const workouts = [
      {
        date: "2026-12-02T09:00:00",
        category: "Legs",
        workoutName: "Back Squat",
      },
      {
        date: "2026-12-02T09:00:00",
        category: "Legs",
        workoutName: "Lunge",
      },
      {
        date: "2026-12-03T09:00:00",
        category: "Legs",
        workoutName: "Back Squat",
      },
    ];

    expect(groupWorkouts(workouts)).toHaveLength(3);
  });
});
