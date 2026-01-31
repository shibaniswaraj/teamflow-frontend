import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { fetchDashboard } from "../api/dashboardApi";
import { useAuth } from "../auth/useAuth";

import AdminDashboard from "../components/dashboard/AdminDashboard";
import ManagerDashboard from "../components/dashboard/ManagerDashboard";
import MemberDashboard from "../components/dashboard/MemberDashboard";

export default function Dashboard() {
  const { auth } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    fetchDashboard()
      .then((res) => {
        if (mounted) setData(res);
      })
      .catch(() => {
        if (mounted) setError("Failed to load dashboard");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "white" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading dashboard…</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  // 🔥 ROLE-BASED RENDER (SINGLE DECISION POINT)
  if (auth.role === "ADMIN") {
    return <AdminDashboard data={data} />;
  }

  if (auth.role === "MANAGER") {
    return <ManagerDashboard data={data} />;
  }

  return <MemberDashboard data={data} />;
}
