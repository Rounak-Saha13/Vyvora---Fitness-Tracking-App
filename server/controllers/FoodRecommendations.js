import dotenv from "dotenv";
import { createError } from "../error.js";

dotenv.config();

const requestGemini = async (model, payload, apiKey) => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": apiKey,
      },
      signal: AbortSignal.timeout(120000),
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw createError(
      502,
      data?.error?.message || `Gemini request failed (${response.status})`
    );
  }

  return data;
};

const getRecommendationText = (response) =>
  response?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter(Boolean)
    .join("")
    .trim();

const getInlineImage = (response) => {
  const imagePart = response?.candidates
    ?.flatMap((candidate) => candidate.content?.parts || [])
    .find((part) => part.inlineData?.data || part.inline_data?.data);

  const image = imagePart?.inlineData || imagePart?.inline_data;
  if (!image?.data || !image?.mimeType?.startsWith("image/")) {
    throw createError(502, "Gemini did not return a generated food image.");
  }

  return `data:${image.mimeType};base64,${image.data}`;
};

const parseRecommendations = (response) => {
  const text = getRecommendationText(response);
  if (!text) {
    throw createError(502, "Gemini returned no food recommendations.");
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw createError(502, "Gemini returned recommendations in an invalid format.");
  }

  if (!Array.isArray(parsed.recommendations) || parsed.recommendations.length !== 3) {
    throw createError(502, "Gemini did not return three food recommendations.");
  }

  return parsed.recommendations.map((item) => {
    const calories = Number(item.calories);
    if (
      typeof item.name !== "string" ||
      typeof item.description !== "string" ||
      typeof item.imagePrompt !== "string" ||
      !Number.isFinite(calories) ||
      calories <= 0 ||
      calories > 2000
    ) {
      throw createError(502, "Gemini returned an incomplete food recommendation.");
    }

    return {
      name: item.name.trim().slice(0, 80),
      description: item.description.trim().slice(0, 220),
      calories: Math.round(calories),
      imagePrompt: item.imagePrompt.trim().slice(0, 500),
    };
  });
};

export const getFoodRecommendations = async (req, res, next) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const textModel = process.env.GEMINI_TEXT_MODEL || "gemini-flash-latest";
    const imageModel = process.env.GEMINI_IMAGE_MODEL;

    if (!apiKey || !imageModel) {
      return next(
        createError(
          503,
          "Gemini is not configured. Set GEMINI_API_KEY and GEMINI_IMAGE_MODEL on the server."
        )
      );
    }

    const caloriesBurned = Number(req.body?.caloriesBurned);
    if (!Number.isFinite(caloriesBurned) || caloriesBurned <= 0 || caloriesBurned > 10000) {
      return next(createError(400, "A valid workout calorie estimate is required."));
    }

    const workouts = Array.isArray(req.body?.workouts)
      ? req.body.workouts.slice(0, 20).map((workout) => ({
          category: String(workout?.category || "Workout").slice(0, 40),
          duration: Math.max(0, Math.min(Number(workout?.duration) || 0, 600)),
        }))
      : [];

    const recommendationResponse = await requestGemini(
      textModel,
      {
        contents: [
          {
            parts: [
              {
                text: [
                  "Suggest exactly three varied, balanced post-workout foods or snacks.",
                  "Treat the three suggestions as alternatives, not a meal plan.",
                  "Use the calorie estimate as context for sensible portions, not as a target that must be fully replaced.",
                  "Avoid medical claims and do not assume allergies or dietary preferences.",
                  "Return only valid JSON with this shape:",
                  '{"recommendations":[{"name":"string","description":"string","calories":number,"imagePrompt":"string"}]}',
                  `Estimated calories burned today: ${Math.round(caloriesBurned)} kcal.`,
                  `Workout categories and durations: ${JSON.stringify(workouts)}.`,
                  "Keep descriptions concise. Make each imagePrompt a distinct prompt for realistic editorial food photography, showing only the plated food with no text, labels, or logos.",
                ].join("\n"),
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      },
      apiKey
    );

    const recommendations = parseRecommendations(recommendationResponse);
    const generatedRecommendations = [];

    for (const recommendation of recommendations) {
      const imageResponse = await requestGemini(
        imageModel,
        {
          contents: [
            {
              parts: [
                {
                  text: `Generate a realistic, appetizing food photograph for this dish: ${recommendation.imagePrompt}`,
                },
              ],
            },
          ],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"],
          },
        },
        apiKey
      );

      generatedRecommendations.push({
        name: recommendation.name,
        description: recommendation.description,
        calories: recommendation.calories,
        image: getInlineImage(imageResponse),
      });
    }

    return res.status(200).json({ recommendations: generatedRecommendations });
  } catch (error) {
    return next(error);
  }
};
