import React, { useEffect, useState, useCallback } from "react";
import styled from "styled-components";
import WorkoutCard from "../components/cards/WorkoutCard";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers";
import { getWorkouts } from "../api";
import { CircularProgress } from "@mui/material";
import { groupWorkouts } from "../utils/groupWorkouts";
import dayjs from "dayjs";
import {
  CalendarMonthRounded,
  TodayRounded,
} from "@mui/icons-material";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 30px 0 48px;
  overflow-y: scroll;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1600px;
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 0 24px;

  @media (max-width: 768px) {
    gap: 16px;
    flex-direction: column;
    padding: 0 14px;
  }
`;

const Left = styled.div`
  width: 320px;
  flex: 0 0 320px;
  box-sizing: border-box;
  padding: 20px;
  border: 1px solid #e8eef6;
  border-radius: 22px;
  background:
    radial-gradient(circle at 100% 0%, rgba(37, 99, 235, 0.1), transparent 150px),
    #ffffff;
  box-shadow: 0 18px 42px rgba(35, 55, 92, 0.09);

  @media (max-width: 768px) {
    width: 100%;
    flex-basis: auto;
  }
`;

const CalendarHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 18px;
`;

const CalendarIcon = styled.div`
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #ffffff;
  background: linear-gradient(145deg, #3b82f6, #1d4ed8);
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
`;

const CalendarSubTitle = styled.div`
  margin-top: 2px;
  color: #94a3b8;
  font-size: 11px;
`;

const Title = styled.div`
  color: #172033;
  font-size: 15px;
  font-weight: 800;
`;

const DateSummary = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 8px;
  padding: 12px 14px;
  border: 1px solid #e8eef6;
  border-radius: 16px;
  background: rgba(248, 250, 252, 0.88);
`;

const DateText = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
`;

const DateNumber = styled.div`
  color: #2563eb;
  font-size: 29px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
`;

const DateDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const Weekday = styled.div`
  color: #26344d;
  font-size: 12px;
  font-weight: 700;
`;

const MonthYear = styled.div`
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
`;

const TodayBadge = styled.span`
  padding: 5px 8px;
  border-radius: 999px;
  color: #1d4ed8;
  background: #dbeafe;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.06em;
`;

const TodayButton = styled.button`
  width: 100%;
  min-height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  color: #2563eb;
  background: #f8fbff;
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;

  &:hover {
    background: #eff6ff;
    transform: translateY(-1px);
  }
`;

const Right = styled.div`
  flex: 1;
  min-width: 0;
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  justify-content: center;
  gap: 20px;
  margin-bottom: 100px;

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, min(100%, 300px));
    gap: 12px;
    justify-content: center;
  }
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0px 16px;
  gap: 22px;

  @media (max-width: 600px) {
    gap: 12px;
  }
`;

const SecTitle = styled.div`
  margin: 0;
  color: #172033;
  font-size: 22px;
  font-weight: 700;
`;

const Workouts = () => {
  const [todaysWorkouts, setTodaysWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(() => dayjs());

  const getTodaysWorkout = useCallback(async () => {
    setLoading(true);

    const token = localStorage.getItem("vyvora-app-token");

    try {
      const res = await getWorkouts(token, `?date=${date.format("YYYY-MM-DD")}`);
      setTodaysWorkouts(res?.data?.todaysWorkouts || []);
      console.log(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, [date]);

  const groupedWorkouts = groupWorkouts(todaysWorkouts);

  useEffect(() => {
    getTodaysWorkout();
  }, [getTodaysWorkout]);

  return (
    <Container>
      <Wrapper>
        <Left>
          <CalendarHeading>
            <CalendarIcon>
              <CalendarMonthRounded />
            </CalendarIcon>
            <div>
              <Title>Workout calendar</Title>
              <CalendarSubTitle>Choose a day to explore</CalendarSubTitle>
            </div>
          </CalendarHeading>

          <DateSummary>
            <DateText>
              <DateNumber>{date.format("D")}</DateNumber>
              <DateDetails>
                <Weekday>{date.format("dddd")}</Weekday>
                <MonthYear>{date.format("MMMM YYYY")}</MonthYear>
              </DateDetails>
            </DateText>
            {date.isSame(dayjs(), "day") && <TodayBadge>TODAY</TodayBadge>}
          </DateSummary>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              value={date}
              onChange={(selectedDate) => {
                if (selectedDate) setDate(selectedDate);
              }}
              sx={{
                width: "100%",
                "& .MuiPickersCalendarHeader-root": {
                  paddingLeft: 0,
                  paddingRight: 0,
                },
                "& .MuiPickersCalendarHeader-label": {
                  color: "#26344d",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                },
                "& .MuiDayCalendar-weekDayLabel": {
                  color: "#94a3b8",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "10px",
                  fontWeight: 700,
                },
                "& .MuiPickersDay-root": {
                  borderRadius: "11px",
                  color: "#475569",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "12px",
                  "&:hover": { backgroundColor: "#eff6ff" },
                },
                "& .MuiPickersDay-root.Mui-selected": {
                  color: "#ffffff",
                  backgroundColor: "#2563eb",
                  "&:hover": { backgroundColor: "#1d4ed8" },
                },
                "& .MuiPickersDay-root.MuiPickersDay-today:not(.Mui-selected)": {
                  borderColor: "#60a5fa",
                  color: "#2563eb",
                  fontWeight: 800,
                },
                "& .MuiIconButton-root": { color: "#64748b" },
              }}
            />
          </LocalizationProvider>

          <TodayButton type="button" onClick={() => setDate(dayjs())}>
            <TodayRounded sx={{ fontSize: 17 }} />
            Jump to today
          </TodayButton>
        </Left>

        <Right>
          <Section>
            <SecTitle>Workouts · {date.format("MMMM D, YYYY")}</SecTitle>

            {loading ? (
              <CircularProgress />
            ) : (
              <CardWrapper>
                {                groupedWorkouts.map(({ key, workout, totals }) => (
                  <WorkoutCard
                    key={key}
                    workout={workout}
                    totals={totals}
                  />
                ))}
              </CardWrapper>
            )}
          </Section>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Workouts;
