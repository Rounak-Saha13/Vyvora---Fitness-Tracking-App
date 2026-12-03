import axios from "axios";

const API = axios.create({
  baseURL: "https://vyvora-fitness-tracking-app.onrender.com/api/",
});

export const UserSignUp = async (data) => API.post("/user/signup", data);
export const UserSignIn = async (data) => API.post("/user/signin", data);
export const updateUserProfile = async (token, data) =>
  API.put("/user/profile", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getDashboardDetails = async (token) =>
  API.get("/user/dashboard", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getFoodRecommendations = async (token, data) =>
  API.post("/user/food-recommendations", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getWorkouts = async (token, date) =>
  await API.get(`/user/workout${date}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addWorkout = async (token, data) =>
  await API.post(`/user/workout`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Tutorials
export const getTutorials = async (token) =>
  API.get("/user/tutorials", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addTutorial = async (token, data) =>
  API.post("/user/tutorials", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateTutorial = async (token, id, data) =>
  API.put(`/user/tutorials/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteTutorial = async (token, id) =>
  API.delete(`/user/tutorials/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
