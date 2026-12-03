import React, { useState } from "react";
import styled from "styled-components";
import { AutoAwesomeRounded, LocalFireDepartmentRounded } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";
import { getFoodRecommendations } from "../../api";

const Section = styled.section`
  padding: 22px;
  border: 1px solid #dce8f8;
  border-radius: 22px;
  background:
    radial-gradient(circle at 100% 0, rgba(6, 182, 212, 0.1), transparent 230px),
    linear-gradient(135deg, #ffffff, #f7fbff);
  box-shadow: 0 15px 34px rgba(35, 55, 92, 0.07);

  @media (max-width: 600px) {
    padding: 17px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const HeadingGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

const IconBadge = styled.div`
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #0e7490;
  background: #cffafe;
`;

const Title = styled.h2`
  margin: 0;
  color: #172033;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

const Description = styled.p`
  margin: 5px 0 0;
  color: #64748b;
  font-size: 12px;
  line-height: 1.6;
`;

const GenerateButton = styled.button`
  min-height: 40px;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 13px;
  border: 0;
  border-radius: 12px;
  color: #ffffff;
  background: linear-gradient(135deg, #0891b2, #2563eb);
  box-shadow: 0 8px 18px rgba(8, 145, 178, 0.2);
  font: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease, opacity 160ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 11px 22px rgba(8, 145, 178, 0.27);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.58;
  }
`;

const Recommendations = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  }
`;

const FoodCard = styled.article`
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e6edf6;
  border-radius: 17px;
  background: #ffffff;
  box-shadow: 0 8px 20px rgba(35, 55, 92, 0.06);
`;

const FoodImage = styled.img`
  display: block;
  width: 100%;
  height: 168px;
  object-fit: cover;
  background: linear-gradient(135deg, #e0f2fe, #ecfeff);
`;

const FoodCopy = styled.div`
  padding: 14px;
`;

const FoodTitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`;

const FoodTitle = styled.h3`
  min-width: 0;
  margin: 0;
  color: #172033;
  font-size: 14px;
  font-weight: 800;
  line-height: 1.4;
`;

const Calories = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  padding: 5px 7px;
  border-radius: 999px;
  color: #c2410c;
  background: #fff7ed;
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
`;

const FoodDescription = styled.p`
  margin: 8px 0 0;
  color: #64748b;
  font-size: 11px;
  line-height: 1.6;
`;

const EmptyState = styled.div`
  min-height: 138px;
  display: grid;
  place-items: center;
  padding: 18px;
  border: 1px dashed #cbd9e9;
  border-radius: 16px;
  color: #64748b;
  background: rgba(255, 255, 255, 0.68);
  text-align: center;
  font-size: 12px;
  line-height: 1.7;
`;

const Footnote = styled.p`
  margin: 14px 0 0;
  color: #94a3b8;
  font-size: 10px;
  line-height: 1.6;
`;

const AiFoodRecommendations = ({ workouts = [], caloriesBurned, onNotify }) => {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(null);
  const safeWorkouts = Array.isArray(workouts) ? workouts : [];
  const workoutContext = safeWorkouts.map((workout) => ({
    category: workout.category || "Workout",
    duration: Number(workout.duration) || 0,
  }));
  const contextKey = JSON.stringify({
    caloriesBurned: Math.round(caloriesBurned),
    workouts: workoutContext,
  });
  const recommendations =
    generated?.contextKey === contextKey ? generated.items : [];
  const canGenerate = Number(caloriesBurned) > 0;

  const generateRecommendations = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("vyvora-app-token");
      const response = await getFoodRecommendations(token, {
        caloriesBurned: Math.round(caloriesBurned),
        workouts: workoutContext,
      });
      setGenerated({
        contextKey,
        items: response.data?.recommendations || [],
      });
      onNotify("AI refuel ideas are ready.", "success");
    } catch (error) {
      onNotify(
        error.response?.data?.message ||
          error.message ||
          "Could not generate food recommendations.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section>
      <Header>
        <HeadingGroup>
          <IconBadge>
            <AutoAwesomeRounded />
          </IconBadge>
          <div>
            <Title>AI refuel ideas</Title>
            <Description>
              Personalized food options using today’s workout and an estimated{" "}
              {Math.round(caloriesBurned).toLocaleString()} kcal burn.
            </Description>
          </div>
        </HeadingGroup>
        <GenerateButton
          type="button"
          disabled={!canGenerate || loading}
          onClick={generateRecommendations}
        >
          {loading ? (
            <CircularProgress size={15} sx={{ color: "#fff" }} />
          ) : (
            <AutoAwesomeRounded sx={{ fontSize: 16 }} />
          )}
          {loading
            ? "Generating..."
            : recommendations.length
              ? "Generate again"
              : "Generate food ideas"}
        </GenerateButton>
      </Header>

      {recommendations.length ? (
        <Recommendations>
          {recommendations.map((food, index) => (
            <FoodCard key={`${food.name}-${index}`}>
              <FoodImage src={food.image} alt={food.name} loading="lazy" />
              <FoodCopy>
                <FoodTitleRow>
                  <FoodTitle>{food.name}</FoodTitle>
                  <Calories>
                    <LocalFireDepartmentRounded sx={{ fontSize: 13 }} />
                    {food.calories} kcal
                  </Calories>
                </FoodTitleRow>
                <FoodDescription>{food.description}</FoodDescription>
              </FoodCopy>
            </FoodCard>
          ))}
        </Recommendations>
      ) : (
        <EmptyState>
          {canGenerate
            ? "Generate three food ideas with AI-created images based on your workout."
            : "Log a workout today to unlock calorie-aware refuel suggestions."}
        </EmptyState>
      )}

      <Footnote>
        Food calories are estimates, not a medical or nutrition plan. AI generation
        sends today's estimated calories and workout categories to OpenRouter.
      </Footnote>
    </Section>
  );
};

export default AiFoodRecommendations;
