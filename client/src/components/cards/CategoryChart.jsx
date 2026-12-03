import React from "react";
import styled from "styled-components";
import { aggregateCaloriesByCategory } from "../../utils/workoutCalories";

const colors = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#F97316",
  "#64748B",
];

const defaultCategories = [
  "Cardio",
  "Push",
  "Yoga",
  "HIIT",
  "Core",
  "Full Body",
  "Legs",
  "Pull",
];

const Card = styled.div`
  flex: 1;
  min-width: 0;
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 20px;
  box-shadow: 0 16px 34px rgba(35, 55, 92, 0.08);
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 600px) {
    padding: 18px;
  }
`;

const Heading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const Title = styled.h3`
  margin: 0;
  color: #172033;
  font-size: 16px;
  font-weight: 700;
`;

const Subtitle = styled.span`
  color: #94a3b8;
  font-size: 11px;
`;

const Donut = styled.div`
  width: 156px;
  height: 156px;
  flex: 0 0 156px;
  position: relative;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: ${({ $gradient }) => $gradient};

  &::before {
    content: "";
    position: absolute;
    inset: 23%;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 2px 8px rgba(35, 55, 92, 0.06);
  }
`;

const DonutCenter = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;

  strong {
    display: block;
    color: #172033;
    font-size: 21px;
    line-height: 1.15;
    letter-spacing: -0.04em;
  }

  span {
    color: #94a3b8;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`;

const ChartArea = styled.div`
  display: flex;
  justify-content: center;
  padding: 2px 0;
`;

const Legend = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 12px;
  row-gap: 12px;
`;

const LegendItem = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 7px;
`;

const Swatch = styled.span`
  width: 8px;
  height: 8px;
  flex: 0 0 8px;
  border-radius: 50%;
  background: ${({ color }) => color};
  box-shadow: 0 0 0 3px ${({ color }) => `${color}1A`};
`;

const Label = styled.span`
  min-width: 0;
  overflow: hidden;
  color: #64748b;
  font-size: 11px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Percentage = styled.span`
  margin-left: auto;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 700;
`;

const EmptyState = styled.div`
  min-height: 156px;
  display: grid;
  place-items: center;
  color: #94a3b8;
  font-size: 12px;
  text-align: center;
`;

const CategoryChart = ({ workouts = [] }) => {
  const caloriesByCategory = aggregateCaloriesByCategory(workouts);

  const categoriesToShow = [...defaultCategories];
  caloriesByCategory.forEach(({ label }) => {
    if (!categoriesToShow.some((category) => category.toLowerCase() === label.toLowerCase())) {
      categoriesToShow.push(label);
    }
  });

  const categories = categoriesToShow.map((label, index) => ({
    id: label,
    label,
    value: caloriesByCategory.get(label.toLowerCase())?.value || 0,
    color: colors[index % colors.length],
  }));
  const activeCategories = categories.filter((item) => item.value > 0);
  const total = categories.reduce((sum, item) => sum + item.value, 0);

  let angle = 0;
  const gradient = activeCategories
    .map((item) => {
      const start = angle;
      angle += (item.value / total) * 360;
      return `${item.color} ${start}deg ${angle}deg`;
    })
    .join(", ");

  return (
    <Card>
      <Heading>
        <Title>Workout Mix</Title>
        <Subtitle>Calories burned today</Subtitle>
      </Heading>
      {total > 0 ? (
        <>
          <ChartArea>
            <Donut
              role="img"
              aria-label={`Workout category mix totaling ${Math.round(total)} calories`}
              $gradient={`conic-gradient(${gradient})`}
            >
              <DonutCenter>
                <strong>{Math.round(total).toLocaleString()}</strong>
                <span>kcal total</span>
              </DonutCenter>
            </Donut>
          </ChartArea>
          <Legend>
            {categories.map((item) => (
              <LegendItem key={item.id ?? item.label}>
                <Swatch color={item.color} />
                <Label title={item.label}>{item.label}</Label>
                <Percentage>{Math.round((item.value / total) * 100)}%</Percentage>
              </LegendItem>
            ))}
          </Legend>
        </>
      ) : (
        <EmptyState>No workout data to show yet.</EmptyState>
      )}
    </Card>
  );
};

export default CategoryChart;
