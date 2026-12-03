import {
  DirectionsRunRounded,
  FitnessCenterRounded,
  LocalFireDepartmentRounded,
  RouteRounded,
  TimelapseRounded,
} from "@mui/icons-material";
import React from "react";
import styled from "styled-components";
import {
  getWorkoutDisplayName,
  getWorkoutDistance,
} from "../../utils/workoutFormat";

const Card = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 300px;
  justify-self: center;
  min-width: 0;
  min-height: 196px;
  padding: 18px;
  border: 1px solid ${({ $accent }) => `${$accent}24`};
  border-radius: 22px;
  box-shadow:
    0 14px 30px rgba(35, 55, 92, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  background:
    radial-gradient(circle at 100% 0%, ${({ $accent }) => `${$accent}12`}, transparent 130px),
    #ffffff;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 40px rgba(35, 55, 92, 0.13);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 18px auto 18px 0;
    width: 3px;
    border-radius: 0 4px 4px 0;
    background: ${({ $accent }) => $accent};
  }

  @media (max-width: 600px) {
    padding: 12px 14px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const CategoryGroup = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 9px;
`;

const ActivityIcon = styled.div`
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: ${({ $accent }) => $accent};
  background: ${({ $accent }) => `${$accent}14`};
`;

const Category = styled.div`
  max-width: 130px;
  overflow: hidden;
  color: ${({ $accent }) => $accent};
  font-size: 10px;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const SessionCount = styled.span`
  display: block;
  margin-top: 2px;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
`;

const Calories = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: 0 0 auto;
  padding: 6px 9px;
  border: 1px solid #ffedd5;
  border-radius: 999px;
  color: #c2410c;
  background: #fff7ed;
  font-size: 11px;
  font-weight: 800;
`;

const Main = styled.div`
  min-width: 0;
`;

const Name = styled.div`
  overflow: hidden;
  color: #172033;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.03em;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Summary = styled.div`
  margin-top: 4px;
  color: #64748b;
  font-size: 12px;
  font-weight: 500;
`;

const Metrics = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #edf2f7;
`;

const Metric = styled.div`
  min-width: 0;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 2px 8px;

  & + & {
    border-left: 1px solid #edf2f7;
  }
`;

const MetricIcon = styled.div`
  display: grid;
  place-items: center;
  color: ${({ $accent }) => $accent};
`;

const MetricCopy = styled.div`
  min-width: 0;
`;

const MetricLabel = styled.div`
  color: #94a3b8;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const MetricValue = styled.div`
  overflow: hidden;
  color: #334155;
  font-size: 11px;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const categoryColors = {
  cardio: "#0891B2",
  core: "#0F9F78",
  "full body": "#7C3AED",
  hiit: "#DC4C3A",
  legs: "#EA7A19",
  pull: "#6D5BD0",
  push: "#2563EB",
  yoga: "#159A82",
};

const WorkoutCard = ({ workout, totals }) => {
  const isRepeated = totals?.sessions > 1;
  const isCardio = workout?.category?.toLowerCase() === "cardio";
  const distance = totals?.distance || getWorkoutDistance(workout);
  const accent =
    categoryColors[workout?.category?.toLowerCase()] || "#2563EB";
  const calories = totals?.calories ?? workout?.caloriesBurned ?? 0;
  const duration = totals?.duration ?? workout?.duration ?? 0;

  const summary = isCardio
    ? isRepeated
      ? `${distance} km across ${totals.sessions} sessions`
      : `${distance} km distance`
    : isRepeated
      ? `${totals.sets} sets · ${totals.reps} total reps`
      : `${workout?.sets} sets × ${workout?.reps} reps`;

  return (
    <Card $accent={accent}>
      <Header>
        <CategoryGroup>
          <ActivityIcon $accent={accent}>
            {isCardio ? (
              <DirectionsRunRounded sx={{ fontSize: 19 }} />
            ) : (
              <FitnessCenterRounded sx={{ fontSize: 18 }} />
            )}
          </ActivityIcon>
          <div>
            <Category $accent={accent}>{workout?.category || "Workout"}</Category>
            {isRepeated && (
              <SessionCount>{totals.sessions} sessions logged</SessionCount>
            )}
          </div>
        </CategoryGroup>
        <Calories>
          <LocalFireDepartmentRounded sx={{ fontSize: 15 }} />
          {calories} kcal
        </Calories>
      </Header>

      <Main>
        <Name title={isCardio ? getWorkoutDisplayName(workout) : workout?.workoutName}>
          {isCardio ? getWorkoutDisplayName(workout) : workout?.workoutName}
        </Name>
        <Summary>{summary}</Summary>
      </Main>

      <Metrics>
        <Metric>
          <MetricIcon $accent={accent}>
            {isCardio ? (
              <RouteRounded sx={{ fontSize: 17 }} />
            ) : (
              <FitnessCenterRounded sx={{ fontSize: 17 }} />
            )}
          </MetricIcon>
          <MetricCopy>
            <MetricLabel>{isCardio ? "Distance" : "Load"}</MetricLabel>
            <MetricValue>
              {isCardio
                ? `${distance} km`
                : `${isRepeated ? `Max ${totals.maxWeight}` : workout?.weight} kg`}
            </MetricValue>
          </MetricCopy>
        </Metric>
        <Metric>
          <MetricIcon $accent={accent}>
            <TimelapseRounded sx={{ fontSize: 17 }} />
          </MetricIcon>
          <MetricCopy>
            <MetricLabel>Duration</MetricLabel>
            <MetricValue>{duration} min</MetricValue>
          </MetricCopy>
        </Metric>
      </Metrics>
    </Card>
  );
};

export default WorkoutCard;
