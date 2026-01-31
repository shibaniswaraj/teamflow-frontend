import { Paper, Typography } from "@mui/material";

export default function WhiteCard({ title, children }) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        height: "100%",
        backgroundColor: "#ffffff",
        color: "#000",
      }}
    >
      {title && (
        <Typography variant="h6" fontWeight={600} gutterBottom>
          {title}
        </Typography>
      )}
      {children}
    </Paper>
  );
}
