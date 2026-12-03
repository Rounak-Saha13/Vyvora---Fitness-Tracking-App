# 🏋️ Vyvora – Fitness Tracking App

<p align="center">
  <b>Empowering your fitness journey through intelligent workout tracking, nutrition management, and progress analytics.</b>
</p>

---

## 📖 Overview

**Vyvora** is a modern full-stack fitness tracking application built using the **MERN Stack**. It helps users manage their fitness journey by tracking workouts, monitoring nutrition, visualizing progress, and accessing fitness tutorials—all from a clean, responsive interface.

Whether you're a beginner or an experienced fitness enthusiast, Vyvora provides the tools needed to stay consistent and achieve your health goals.

---

## ✨ Features

* 🔐 Secure User Authentication
* 💪 Workout Tracking & History
* 🍎 Nutrition Management
* 📊 Progress Analytics
* 🎥 Fitness Tutorial Library
* 📱 Fully Responsive Design
* 🎨 Modern UI with Material UI & Styled Components
* ⚡ Fast and Interactive User Experience

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Styled Components
* Material UI
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Bcrypt

---

## 📂 Project Structure

```text
Vyvora/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── middleware/
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/Rounak-Saha13/Vyvora---Fitness-Tracking-App.git
```

```bash
cd Vyvora---Fitness-Tracking-App
```

---

## 📦 Install Dependencies

### Frontend

```bash
cd client
npm install
```

### Backend

```bash
cd server
npm install
```

---

## ▶️ Run the Application

### Start Backend

```bash
npm start
```

### Start Frontend

```bash
npm start
```

Deployed application:

```text
https://vyvora-fitness-tracking-app.vercel.app/
```

When running the frontend locally with `npm start`, it is available at `http://localhost:3000`.

---

## 🔑 Environment Variables

Create a `.env` file inside the **server** directory.

```env
MONGO_URL=your_mongodb_connection_string
JWT=your_jwt_secret
PORT=8080
GEMINI_API_KEY=your_rotated_gemini_api_key
GEMINI_TEXT_MODEL=gemini-flash-latest
GEMINI_IMAGE_MODEL=your_enabled_image_generation_model
```

The dashboard's AI refuel cards use the text model for food ideas and the image
model for generated food photos. Keep the Gemini key on the server only; the
image model must support image output through `generateContent`.

---

## 📸 Application Modules

* Authentication
* Dashboard
* Workout Tracker
* Progress Analytics
* Fitness Tutorials
* About Page

---

## 🎯 Future Enhancements

* AI-powered workout recommendations
* Calorie calculator
* Water intake tracker
* Sleep tracking
* Exercise reminders
* Dark/Light mode
* Social fitness challenges
* Wearable device integration

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome.

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## 👨‍💻 Developer

**Rounak Saha**

Full Stack Developer passionate about building modern, user-friendly web applications using the MERN Stack.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">
Made with ❤️ using the MERN Stack
</p>
