import { Box, Grid, Typography, Chip } from "@mui/material";
import WhiteCard from "../common/WhiteCard";

export default function ManagerDashboard({ data }) {
  const { projects = [] } = data;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom color="white">
        Manager Dashboard
      </Typography>

      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid item xs={12} md={6} key={project.projectId}>
            <WhiteCard title={project.projectName}>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {Object.entries(project.taskStatusCount || {}).map(
                  ([status, count]) => (
                    <Chip key={status} label={`${status}: ${count}`} />
                  )
                )}
              </Box>
            </WhiteCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
