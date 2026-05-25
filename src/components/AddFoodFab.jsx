import React from "react";
import { Fab, Typography } from "@mui/material";

function AddFoodFab({ onClick, label = "Log food" }) {
  return (
    <Fab
      color="primary"
      aria-label={label}
      onClick={onClick}
      variant="extended"
      sx={{
        position: "fixed",
        right: { xs: 16, sm: 24, md: 32 },
        bottom: { xs: 16, sm: 28, md: 36 },
        zIndex: (t) => t.zIndex.speedDial,
        px: { xs: 2, sm: 3 },
        boxShadow: 6,
      }}
    >
      <Typography component="span" sx={{ fontWeight: 700, fontSize: "1.1rem", mr: 0.5 }}>
        +
      </Typography>
      <Typography component="span" sx={{ fontWeight: 600, display: { xs: "none", sm: "inline" } }}>
        Log food
      </Typography>
    </Fab>
  );
}

export default AddFoodFab;
