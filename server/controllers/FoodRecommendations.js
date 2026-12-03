import dotenv from "dotenv";
import { createError } from "../error.js";

dotenv.config();

const requestOpenRouter = async (model, payload, apiKey) => {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(120000),
    body: JSON.stringify({ model, ...payload }),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw createError(
      502,
      data?.error?.message || `OpenRouter request failed (${response.status})`
    );
  }

  return data;
};

const getRecommendationText = (response) => {
  const content = response?.choices?.[0]?.message?.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .filter((part) => typeof part.text === "string")
      .map((part) => part.text)
      .join("")
      .trim();
  }
  return "";
};

const getGeneratedImage = (response) => {
  const message = response?.choices?.[0]?.message;
  const imageParts = [
    ...(Array.isArray(message?.images) ? message.images : []),
    ...(Array.isArray(message?.content) ? message.content : []),
  ];
  const imageUrl = imageParts
    .map((part) => part.image_url?.url || part.url)
    .find((url) => typeof url === "string");

  if (typeof imageUrl === "string" && imageUrl.startsWith("data:image/")) {
    return imageUrl;
  }

  if (typeof imageUrl === "string") {
    try {
      const parsedUrl = new URL(imageUrl);
      if (parsedUrl.protocol === "https:") return parsedUrl.toString();
    } catch {
      throw createError(502, "OpenRouter returned an invalid image URL.");
    }
  }

  throw createError(502, "OpenRouter did not return a generated food image.");
};

const parseRecommendations = (response) => {
  const text = getRecommendationText(response);
  if (!text) {
    throw createError(502, "OpenRouter returned no food recommendations.");
  }

  let parsed;
  try {
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    if (jsonStart === -1 || jsonEnd <= jsonStart) {
      throw new Error("Missing JSON object");
    }
    parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));
  } catch {
    throw createError(502, "OpenRouter returned recommendations in an invalid format.");
  }

  if (!Array.isArray(parsed.recommendations) || parsed.recommendations.length !== 3) {
    throw createError(502, "OpenRouter did not return three food recommendations.");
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
      throw createError(502, "OpenRouter returned an incomplete food recommendation.");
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
    const apiKey = process.env.OPENROUTER_API_KEY;
    const textModel =
      process.env.OPENROUTER_TEXT_MODEL || "openai/gpt-oss-120b";
    const imageModel =
      process.env.OPENROUTER_IMAGE_MODEL || "bytedance-seed/seedream-4.5";

    if (!apiKey) {
      return next(
        createError(
          503,
          "OpenRouter is not configured. Set OPENROUTER_API_KEY on the server."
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

    const recommendationResponse = await requestOpenRouter(
      textModel,
      {
        messages: [
          {
            role: "user",
            content: [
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
        temperature: 0.7,
      },
      apiKey
    );

    const recommendations = parseRecommendations(recommendationResponse);
    const generatedRecommendations = [];

    for (const recommendation of recommendations) {
      const imageResponse = await requestOpenRouter(
        imageModel,
        {
          messages: [
            {
              role: "user",
              content: `Generate a realistic, appetizing food photograph for this dish: ${recommendation.imagePrompt}`,
            },
          ],
          modalities: ["image", "text"],
        },
        apiKey
      );

      generatedRecommendations.push({
        name: recommendation.name,
        description: recommendation.description,
        calories: recommendation.calories,
        image: getGeneratedImage(imageResponse),
      });
    }

    return res.status(200).json({ recommendations: generatedRecommendations });
  } catch (error) {
    return next(error);
  }
};
