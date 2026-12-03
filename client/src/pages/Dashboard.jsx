import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { BoltRounded, CalendarTodayRounded, TrendingUpRounded } from "@mui/icons-material";
import { counts } from "../utils/data";
import CountsCard from "../components/cards/CountsCard";
import WeeklyStatCard from "../components/cards/WeeklyStatCard";
import CategoryChart from "../components/cards/CategoryChart";
import AiFoodRecommendations from "../components/cards/AiFoodRecommendations";
import AddWorkout from "../components/AddWorkout";
import WorkoutCard from "../components/cards/WorkoutCard";
import { addWorkout, getDashboardDetails, getWorkouts } from "../api";
import { groupWorkouts } from "../utils/groupWorkouts";
import { formatWorkoutForApi } from "../utils/workoutFormat";
import {
  WEEKLY_CALORIE_GOAL,
  getWeeklyCalorieProgress,
} from "../utils/weeklyCalorieProgress";
import { getTotalCaloriesBurned } from "../utils/workoutCalories";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 28px 0 48px;
  overflow-y: scroll;
  background:
    radial-gradient(circle at 92% 4%, rgba(0, 122, 255, 0.09), transparent 220px),
    ${({ theme }) => theme.bg};
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 24px;

  @media (max-width: 768px) {
    gap: 16px;
    padding: 0 14px;
  }
`;

const Hero = styled.header`
  min-height: 150px;
  border-radius: 24px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  overflow: hidden;
  position: relative;
  color: #ffffff;
  background: linear-gradient(135deg, #19243d 0%, #24314f 58%, #315bc7 130%);
  box-shadow: 0 18px 50px rgba(36, 49, 79, 0.16);

  &::after {
    content: "";
    position: absolute;
    width: 180px;
    height: 180px;
    right: -54px;
    top: -82px;
    border: 28px solid rgba(255, 255, 255, 0.08);
    border-radius: 50%;
  }

  @media (max-width: 768px) {
    min-height: 132px;
    padding: 22px;
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const Greeting = styled.h1`
  margin: 0;
  font-size: clamp(28px, 4vw, 44px);
  line-height: 1.08;
  letter-spacing: -0.04em;
`;

const HeroSubtitle = styled.p`
  margin: 10px 0 0;
  color: rgba(255, 255, 255, 0.74);
  font-size: 14px;
`;

const ProgressOrb = styled.div`
  width: 112px;
  height: 112px;
  flex: 0 0 112px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  text-align: center;
  position: relative;
  z-index: 1;
  --progress: ${({ $progress }) => $progress}%;
  background:
    radial-gradient(circle at center, #24314f 54%, transparent 55%),
    conic-gradient(
      #67e8f9 0 var(--progress),
      rgba(255, 255, 255, 0.14) var(--progress) 100%
    );
  box-shadow: 0 12px 32px rgba(3, 7, 18, 0.22);

  strong {
    display: block;
    font-size: 24px;
  }

  span {
    display: block;
    color: rgba(255, 255, 255, 0.68);
    font-size: 11px;
  }

  @media (max-width: 768px) {
    width: 88px;
    height: 88px;
    flex-basis: 88px;
  }
`;

const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const AnalyticsGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.85fr) minmax(280px, 0.9fr);
  gap: 16px;
  align-items: stretch;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.01em;
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 40px;

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const CountBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  border-radius: 999px;
  color: #2563eb;
  background: #eef4ff;
  font-size: 12px;
  font-weight: 700;
`;

const EmptyState = styled.div`
  grid-column: 1 / -1;
  min-height: 150px;
  border: 1px dashed #cbd5e1;
  border-radius: 18px;
  display: grid;
  place-items: center;
  text-align: center;
  color: #94a3b8;
  background: #fbfdff;
  font-size: 14px;
`;

const dashboardDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

const getFirstName = (name) => {
  const first = (name || "").trim().split(/\s+/)[0];
  return first || "Athlete";
};

const getDateQueryValue = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;

const Dashboard = ({ onNotify }) => {
  const { currentUser } = useSelector((state) => state.user);
  const [data, setData] = useState();
  const [buttonLoading, setButtonLoading] = useState(false);
  const [todaysWorkouts, setTodaysWorkouts] = useState([]);
  const [weeklyWorkouts, setWeeklyWorkouts] = useState([]);
  const [workout, setWorkout] = useState(`#Legs
-Back Squat
-5 setsX15 reps
-30 kg
-10 min`);

  const dashboardData = async () => {
    const token = localStorage.getItem("vyvora-app-token");
    await getDashboardDetails(token).then((res) => {
      setData(res.data);
      console.log(res.data);
    });
  };

  const getTodaysWorkout = async () => {
    const token = localStorage.getItem("vyvora-app-token");
    await getWorkouts(token, "").then((res) => {
      setTodaysWorkouts(res?.data?.todaysWorkouts);
      console.log(res.data);
    });
  };

  const getWeeklyWorkouts = useCallback(async () => {
    const token = localStorage.getItem("vyvora-app-token");
    const today = new Date();
    const mondayOffset = (today.getDay() + 6) % 7;
    const monday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - mondayOffset
    );

    try {
      const responses = await Promise.all(
        Array.from({ length: 7 }, (_, index) => {
          const date = new Date(monday);
          date.setDate(monday.getDate() + index);
          return getWorkouts(token, `?date=${getDateQueryValue(date)}`);
        })
      );
      setWeeklyWorkouts(
        responses.flatMap((response) => response?.data?.todaysWorkouts || [])
      );
    } catch (error) {
      onNotify(
        error.response?.data?.message ||
          "Could not load this week's activity progress.",
        "warning"
      );
    }
  }, [onNotify]);

  const addNewWorkout = async () => {
    setButtonLoading(true);
    const token = localStorage.getItem("vyvora-app-token");

    try {
      const response = await addWorkout(token, {
        workoutString: formatWorkoutForApi(workout),
      });
      onNotify(
        response.data?.message || "Workout added successfully.",
        "success"
      );

      try {
        await Promise.all([
          dashboardData(),
          getTodaysWorkout(),
          getWeeklyWorkouts(),
        ]);
      } catch {
        onNotify(
          "Workout was saved, but the dashboard could not refresh. Please reload.",
          "warning"
        );
      }
    } catch (error) {
      onNotify(
        error.response?.data?.message ||
          error.message ||
          "Failed to add workout.",
        "error"
      );
    } finally {
      setButtonLoading(false);
    }
  };

  const groupedTodaysWorkouts = groupWorkouts(todaysWorkouts);
  const todaysCalories = getTotalCaloriesBurned(todaysWorkouts);
  const weeklyCalories = getTotalCaloriesBurned(weeklyWorkouts);
  const { percentage: weeklyProgress } =
    getWeeklyCalorieProgress(weeklyCalories);

  useEffect(() => {
    dashboardData();
    getTodaysWorkout();
  }, []);

  useEffect(() => {
    getWeeklyWorkouts();
  }, [getWeeklyWorkouts]);

  return (
    <Container>
      <Wrapper>
        <Hero>
          <HeroCopy>
            <Eyebrow>
              <CalendarTodayRounded sx={{ fontSize: 15 }} />
              {dashboardDate}
            </Eyebrow>
            <Greeting>Ready to move, {getFirstName(currentUser?.name)}?</Greeting>
            <HeroSubtitle>
              You've burned about {Math.round(weeklyCalories).toLocaleString()}{" "}
              calories this week.
            </HeroSubtitle>
          </HeroCopy>
          <ProgressOrb $progress={weeklyProgress}>
            <div>
              <strong>{weeklyProgress}%</strong>
              <span>{WEEKLY_CALORIE_GOAL.toLocaleString()} kcal goal</span>
            </div>
          </ProgressOrb>
        </Hero>

        <Metrics>
          {counts.map((item) => (
            <CountsCard key={item.id || item.label} item={item} data={data} />
          ))}
        </Metrics>

        <AnalyticsGrid>
          <WeeklyStatCard data={data} />
          <CategoryChart workouts={todaysWorkouts} />
          <AddWorkout
            workout={workout}
            setWorkout={setWorkout}
            addNewWorkout={addNewWorkout}
            buttonLoading={buttonLoading}
          />
        </AnalyticsGrid>

        <AiFoodRecommendations
          workouts={todaysWorkouts}
          caloriesBurned={todaysCalories}
          onNotify={onNotify}
        />

        <Section>
          <SectionHeader>
            <Title>Today's Workouts</Title>
            <CountBadge>
              <BoltRounded sx={{ fontSize: 16 }} />
              {groupedTodaysWorkouts.length} activities
            </CountBadge>
          </SectionHeader>

          <CardWrapper>
            {groupedTodaysWorkouts.length ? (
              groupedTodaysWorkouts.map(({ key, workout, totals }) => (
                <WorkoutCard
                  key={key}
                  workout={workout}
                  totals={totals}
                />
              ))
            ) : (
              <EmptyState>
                <div>
                  <TrendingUpRounded sx={{ fontSize: 28, mb: 1 }} />
                  <div>No workouts logged yet. Start your first session.</div>
                </div>
              </EmptyState>
            )}
          </CardWrapper>
        </Section>
      </Wrapper>
    </Container>
  );
};

export default Dashboard;
