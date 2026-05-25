import React, { useState } from "react";
import {
  Box,
  Button,
  Modal,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { api } from "../config/api";

function FoodModal({ open, onClose, onSuccess }) {
  const theme = useTheme();
  const compactFields = useMediaQuery(theme.breakpoints.down("sm"));
  const [foodName, setFoodName] = useState("");
  const [calories, setCalories] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const reset = () => {
    setFoodName("");
    setCalories("");
    setFormError("");
  };

  const handleClose = () => {
    if (!submitting) {
      reset();
      onClose();
    }
  };

  const handleSubmit = () => {
    const name = foodName.trim();
    const cals = calories === "" ? NaN : Number(calories);
    if (!name) {
      setFormError("Enter a food name.");
      return;
    }
    if (!Number.isFinite(cals) || cals < 0) {
      setFormError("Enter a valid calorie amount.");
      return;
    }
    setFormError("");
    setSubmitting(true);
    api
      .post("/food", { foodName: name, calories: cals })
      .then(() => {
        reset();
        onClose();
        onSuccess?.();
      })
      .catch(() => {
        setFormError("Could not save. Check the API.");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="food-modal-title">
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "min(calc(100vw - 24px), 440px)", sm: 420 },
          maxWidth: "calc(100vw - 24px)",
          maxHeight: "min(90vh, 560px)",
          overflow: "auto",
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: { xs: 2, sm: 3 },
          outline: "none",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          id="food-modal-title"
          variant="h6"
          component="h2"
          sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.1rem", sm: "1.25rem" } }}
        >
          Log food
        </Typography>

        <Stack spacing={{ xs: 1.5, sm: 2 }}>
          <TextField
            fullWidth
            label="Food name"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            disabled={submitting}
            size={compactFields ? "small" : "medium"}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            fullWidth
            label="Calories"
            type="number"
            inputProps={{ min: 0, step: 1 }}
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            disabled={submitting}
            size={compactFields ? "small" : "medium"}
            InputLabelProps={{ shrink: true }}
          />
          {formError && (
            <Typography color="error" variant="body2">
              {formError}
            </Typography>
          )}
          <Stack
            direction={{ xs: "column-reverse", sm: "row" }}
            spacing={{ xs: 1, sm: 1.5 }}
            justifyContent="flex-end"
            sx={{ pt: 1 }}
          >
            <Button
              variant="outlined"
              onClick={handleClose}
              disabled={submitting}
              fullWidth
              sx={{ width: { sm: "auto" } }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={submitting}
              fullWidth
              sx={{ width: { sm: "auto" }, minWidth: { sm: 120 } }}
            >
              {submitting ? "Saving…" : "Save"}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}

export default FoodModal;
