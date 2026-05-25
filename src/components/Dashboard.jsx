import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Container,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { api } from "../config/api";

function StatCard({ title, value, gradient, loading }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        background: gradient,
        color: "common.white",
        border: "1px solid",
        borderColor: "rgba(255,255,255,0.12)",
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography
          variant="overline"
          sx={{ opacity: 0.9, fontSize: { xs: "0.65rem", sm: "0.75rem" } }}
        >
          {title}
        </Typography>
        {loading ? (
          <Skeleton
            variant="rounded"
            width="60%"
            height={44}
            sx={{ mt: 1, bgcolor: "rgba(255,255,255,0.15)" }}
          />
        ) : (
          <Typography
            variant="h3"
            component="p"
            sx={{
              fontWeight: 800,
              mt: 0.5,
              fontSize: { xs: "1.75rem", sm: "2.125rem", md: "2.5rem" },
              lineHeight: 1.1,
            }}
          >
            {value ?? "—"}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

function Dashboard({ refreshKey = 0 }) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .get("/workout/dashboard")
      .then((res) => {
        if (!cancelled) setData(res.data || {});
      })
      .catch(() => {
        if (!cancelled) setError("Could not load dashboard. Is the API running?");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  return (
    <Box component="main" sx={{ pb: { xs: 10, sm: 12 } }}>
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Stack spacing={{ xs: 2, sm: 2.5 }} sx={{ mb: { xs: 2, sm: 3 } }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.35rem", sm: "1.75rem", md: "2rem" },
              letterSpacing: "-0.02em",
            }}
          >
            Today&apos;s overview
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 560, fontSize: { xs: "0.85rem", sm: "0.875rem" } }}
          >
            Calories and workouts from your backend. Resize the window — layout adapts from
            one column on phones to a wider grid on tablets and desktop.
          </Typography>
        </Stack>

        {error && (
          <Typography color="error" sx={{ mb: 2 }} role="alert">
            {error}
          </Typography>
        )}

        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, sm: 2.5, md: 3 },
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(2, minmax(0, 1fr))",
            },
            maxWidth: { lg: 900 },
          }}
        >
          <StatCard
            title="Total calories"
            value={data.totalCalories}
            loading={loading}
            gradient="linear-gradient(135deg, #ff6b4a 0%, #c62828 100%)"
          />
          <StatCard
            title="Workouts logged"
            value={data.totalWorkouts}
            loading={loading}
            gradient="linear-gradient(135deg, #1e88e5 0%, #5c6bc0 100%)"
          />
        </Box>
      </Container>
    </Box>
  );
}

export default Dashboard;
