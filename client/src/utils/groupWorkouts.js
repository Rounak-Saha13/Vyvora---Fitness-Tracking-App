const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const getDistance = (workout) => {
  const storedDistance = Number(workout.distance);
  if (Number.isFinite(storedDistance) && storedDistance > 0) {
    return storedDistance;
  }

  const match = workout.workoutName?.match(/\((\d+(?:\.\d+)?)\s*km\)\s*$/i);
  return match ? Number(match[1]) : 0;
};

const getDateKey = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "unknown-date";

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

export const groupWorkouts = (workouts = []) => {
  const groups = new Map();

  workouts.forEach((workout) => {
    const category = String(workout.category || "").trim().toLowerCase();
    const name = String(workout.workoutName || "").trim().toLowerCase();
    const key = JSON.stringify([getDateKey(workout.date), category, name]);
    let group = groups.get(key);

    if (!group) {
      group = {
        key,
        workout,
        totals: {
          sessions: 0,
          sets: 0,
          reps: 0,
          distance: 0,
          duration: 0,
          calories: 0,
          maxWeight: 0,
        },
      };
      groups.set(key, group);
    }

    const sets = toNumber(workout.sets);
    const reps = toNumber(workout.reps);
    const weight = toNumber(workout.weight);

    group.totals.sessions += 1;
    group.totals.sets += sets;
    group.totals.reps += sets * reps;
    group.totals.distance += getDistance(workout);
    group.totals.duration += toNumber(workout.duration);
    group.totals.calories += toNumber(workout.caloriesBurned);
    group.totals.maxWeight = Math.max(group.totals.maxWeight, weight);
  });

  return Array.from(groups.values());
};
