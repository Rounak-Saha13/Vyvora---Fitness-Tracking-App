import { useCallback, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import { ThemeProvider, styled } from "styled-components";
import { lightTheme } from "./utils/Themes";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Authentication from "./pages/Authentication";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Tutorials from "./pages/Tutorials";
import AboutUs from "./pages/AboutUs";
import Profile from "./pages/Profile";

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  overflow-x: hidden;
  overflow-y: auto;
  transition: all 0.2s ease;
`;

function App() {
  const { currentUser } = useSelector((state) => state.user);
  const [notification, setNotification] = useState(null);
  const notify = useCallback(
    (message, severity) => setNotification({ message, severity }),
    []
  );

  return (
    <ThemeProvider theme={lightTheme}>
      <BrowserRouter>
        {currentUser ? (
          <Container>
            <Navbar currentUser={currentUser} />
            <Routes>
              <Route path="/" exact element={<Dashboard onNotify={notify} />} />
              <Route path="/workouts" exact element={<Workouts />} />
              <Route
                path="/profile"
                exact
                element={<Profile onNotify={notify} />}
              />
              <Route
                path="/tutorials"
                exact
                element={<Tutorials onNotify={notify} />}
              />
              <Route path="/aboutus" exact element={<AboutUs />} />
            </Routes>
          </Container>
        ) : (
          <Container>
            <Authentication onNotify={notify} />
          </Container>
        )}
        <Snackbar
          open={Boolean(notification)}
          autoHideDuration={5000}
          onClose={() => setNotification(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setNotification(null)}
            severity={notification?.severity || "error"}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {notification?.message}
          </Alert>
        </Snackbar>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
