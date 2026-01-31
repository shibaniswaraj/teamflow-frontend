import { Box, Grid, Typography } from "@mui/material";
import WhiteCard from "../common/WhiteCard";

function StatCard({ label, value }) {
  return (
    <WhiteCard>
      <Typography variant="body2" sx={{ opacity: 0.7 }}>
        {label}
      </Typography>
      <Typography variant="h4" fontWeight={700}>
        {value}
      </Typography>
    </WhiteCard>
  );
}

export default function AdminDashboard({ data }) {
  const {
    totalProjects,
    totalUsers,
    totalManagers,
    totalMembers,
    topProjects = [],
    upcomingDeadlines = [],
    recentActivities = [],
  } = data;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom color="white">
        Admin Dashboard
      </Typography>

      {/* ================= STATS ================= */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Projects" value={totalProjects} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Users" value={totalUsers} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Managers" value={totalManagers} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Members" value={totalMembers} />
        </Grid>
      </Grid>

      {/* ================= INFO CARDS ================= */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <WhiteCard title="Top Projects">
            {topProjects.length === 0
              ? "No projects"
              : topProjects.map((p) => (
                  <div key={p.projectId}>{p.projectName}</div>
                ))}
          </WhiteCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <WhiteCard title="Upcoming Deadlines">
            {upcomingDeadlines.length === 0
              ? "No upcoming deadlines"
              : upcomingDeadlines.map((d) => (
                  <div key={d.taskId}>
                    {d.taskTitle} — {d.deadline}
                  </div>
                ))}
          </WhiteCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <WhiteCard title="Recent Activity">
            {recentActivities.length === 0
              ? "No activity"
              : recentActivities.map((a, i) => (
                  <div key={i}>{a.description}</div>
                ))}
          </WhiteCard>
        </Grid>
      </Grid>
    </Box>
  );
}
