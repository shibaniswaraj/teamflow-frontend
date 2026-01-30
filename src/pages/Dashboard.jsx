import { Box, Typography } from "@mui/material";

export default function Dashboard() {
  return (
    <Box
      sx={{
        padding: 4,
        color: "white",
      }}
    >
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Dashboard
      </Typography>

      <Typography variant="body1">
        You are successfully logged in 🎉
      </Typography>

      <Typography variant="body2" sx={{ mt: 2, opacity: 0.8 }}>
        This is a temporary dashboard. Real widgets will be added later.
      </Typography>
    </Box>
  );
}
