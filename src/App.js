import React, { useCallback, useState } from "react";
import { Box, Container, CssBaseline, ThemeProvider } from "@mui/material";
import AddFoodFab from "./components/AddFoodFab";
import Dashboard from "./components/Dashboard";
import FoodModal from "./components/FoodModal";
import { appTheme } from "./theme";

function App() {
  const [foodOpen, setFoodOpen] = useState(false);
  const [dashboardKey, setDashboardKey] = useState(0);

  const refreshDashboard = useCallback(() => {
    setDashboardKey((k) => k + 1);
  }, []);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 212, 170, 0.18), transparent)",
        }}
      >
        <Box
          component="header"
          sx={{
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Container
            maxWidth="lg"
            sx={{
              py: { xs: 1.5, sm: 2 },
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Box
              component="span"
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.03em",
                fontSize: { xs: "1.1rem", sm: "1.35rem" },
              }}
            >
              FitTrack
            </Box>
            <Box
              component="span"
              sx={{
                color: "text.secondary",
                fontSize: { xs: "0.75rem", sm: "0.875rem" },
              }}
            >
              Synced with your API
            </Box>
          </Container>
        </Box>

        <Dashboard refreshKey={dashboardKey} />

        <AddFoodFab onClick={() => setFoodOpen(true)} />

        <FoodModal
          open={foodOpen}
          onClose={() => setFoodOpen(false)}
          onSuccess={refreshDashboard}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
