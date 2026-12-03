import React from "react";
import styled from "styled-components";
import { BarChart, BarElementPath } from "@mui/x-charts/BarChart";

const barColors = [
  "#2563EB",
  "#06B6D4",
  "#14B8A6",
  "#84CC16",
  "#F59E0B",
  "#F97316",
  "#8B5CF6",
];

const MultiColorBar = (props) => {
  const color = barColors[props.ownerState.dataIndex % barColors.length];
  const ownerState = { ...props.ownerState, color };

  return <BarElementPath {...props} color={color} ownerState={ownerState} />;
};

const Card = styled.div`
  flex: 1;
  min-width: 0;
  padding: 24px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 20px;
  box-shadow: 0 16px 34px rgba(35, 55, 92, 0.09);
  background:
    linear-gradient(160deg, #ffffff 70%, #fff8ef 100%);
  display: flex;
  flex-direction: column;
  gap: 6px;
  @media (max-width: 600px) {
    padding: 16px;
  }
`;
const Title = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: ${({ theme }) => theme.primary};
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const WeeklyStatCard = ({ data }) => {
  return (
    <Card>
      <Title>Weekly Calories Burned</Title>
      {data?.totalWeeksCaloriesBurnt && (
        <BarChart
          xAxis={[
            { scaleType: "band", data: data?.totalWeeksCaloriesBurnt?.weeks },
          ]}
          series={[
            {
              data: data?.totalWeeksCaloriesBurnt?.caloriesBurned,
              color: barColors[0],
            },
          ]}
          slots={{ bar: MultiColorBar }}
          height={300}
        />
      )}
    </Card>
  );
};

export default WeeklyStatCard;
