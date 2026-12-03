import dotenv from "dotenv";
import { createError } from "../error.js";

dotenv.config();

const requestCloudflareAI = async (accountId, apiToken, model, input) => {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${model}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiToken}`,
      },
      signal: AbortSignal.timeout(120000),
      body: JSON.stringify(input),
    }
  );
  const data = await response.json().catch(() => null);

  if (!response.ok || data?.success === false) {
    const providerMessage = data?.errors
      ?.map((error) => error?.message)
      .filter(Boolean)
      .join("; ");
    throw createError(
      502,
      providerMessage || `Cloudflare Workers AI request failed (${response.status})`
    );
  }

  return data;
};

const getRecommendationText = (response) => {
  const content = response?.result?.response;
  return typeof content === "string" ? content.trim() : "";
};

const getGeneratedImage = (response) => {
  const image = response?.result?.image;
  if (
    typeof image === "string" &&
    image.length % 4 !== 1 &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(image)
  ) {
    return `data:image/jpeg;base64,${image}`;
  }

  throw createError(502, "Cloudflare Workers AI did not return a generated food image.");
};

const parseRecommendations = (response) => {
  const text = getRecommendationText(response);
  if (!text) {
    throw createError(502, "Cloudflare Workers AI returned no food recommendations.");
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
    throw createError(502, "Cloudflare Workers AI returned recommendations in an invalid format.");
  }

  if (!Array.isArray(parsed.recommendations) || parsed.recommendations.length !== 3) {
    throw createError(502, "Cloudflare Workers AI did not return three food recommendations.");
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
      throw createError(502, "Cloudflare Workers AI returned an incomplete food recommendation.");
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
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;
    const textModel =
      process.env.CLOUDFLARE_TEXT_MODEL || "@cf/meta/llama-3.1-8b-instruct";
    const imageModel =
      process.env.CLOUDFLARE_IMAGE_MODEL ||
      "@cf/black-forest-labs/flux-1-schnell";

    if (!accountId || !apiToken) {
      return next(
        createError(
          503,
          "Cloudflare Workers AI is not configured. Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN on the server."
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

    const recommendationResponse = await requestCloudflareAI(
      accountId,
      apiToken,
      textModel,
      {
        prompt: [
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
        temperature: 0.7,
      }
    );

    const recommendations = parseRecommendations(recommendationResponse);
    const generatedRecommendations = [];

    for (const recommendation of recommendations) {
      const imageResponse = await requestCloudflareAI(
        accountId,
        apiToken,
        imageModel,
        {
          prompt: `Generate a realistic, appetizing food photograph for this dish: ${recommendation.imagePrompt}`,
        }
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
