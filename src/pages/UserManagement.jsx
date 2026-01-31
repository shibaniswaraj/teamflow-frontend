import { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  IconButton,
  Chip,
  CircularProgress,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useNavigate } from "react-router-dom";


import { fetchUsers } from "../api/userApi";

const PAGE_SIZE = 8;

export default function UserManagement() {
    const navigate = useNavigate();  
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef(null);

  // 🔹 Load users from backend (REAL lazy loading)
  const loadUsers = async (reset = false) => {
    if (loading) return;
    if (!hasMore && !reset) return;

    setLoading(true);

    const currentPage = reset ? 0 : page;

    try {
      const data = await fetchUsers(currentPage, PAGE_SIZE);

      setUsers((prev) =>
        reset ? data.content : [...prev, ...data.content]
      );

      setHasMore(!data.last);
      setPage(currentPage + 1);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Initial load
  useEffect(() => {
    loadUsers(true);
  }, []);

  // 🔹 Scroll detection
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 5) {
      loadUsers();
    }
  };

  // 🔹 Role color helper (UNCHANGED)
  const roleColor = (role) => {
    switch (role) {
      case "ADMIN":
        return { bg: "#EDE7F6", text: "#5E35B1" };
      case "MANAGER":
        return { bg: "#E3F2FD", text: "#1565C0" };
      default:
        return { bg: "#E8F5E9", text: "#2E7D32" };
    }
  };

  return (
    <Box>
      {/* Heading */}
      <Typography
        variant="h4"
        fontWeight={700}
        color="white"
        mb={3}
        sx={{ letterSpacing: 0.4 }}
      >
        User Management
      </Typography>

      {/* Buttons */}
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Button
          startIcon={<AddIcon />}
          variant="outlined"
          sx={{
            color: "white",
            borderColor: "rgba(255,255,255,0.4)",
          }}
            onClick={() => navigate("/users/create")}
        >
          Add New User
        </Button>

        <Button
          startIcon={<RefreshIcon />}
          variant="outlined"
          sx={{
            color: "white",
            borderColor: "rgba(255,255,255,0.4)",
          }}
          onClick={() => {
            setUsers([]);
            setPage(0);
            setHasMore(true);
            loadUsers(true);
          }}
        >
          Refresh
        </Button>
      </Box>

      {/* Card */}
      <Paper
        sx={{
          borderRadius: 3,
          p: 2,
          boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
        }}
      >
        {/* Header row */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "60px 2fr 3fr 2fr 1fr",
            px: 2,
            py: 1.5,
            fontWeight: 600,
            color: "#607D8B",
            fontSize: 17,
          }}
        >
          <span>Sr No.</span>
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span style={{ textAlign: "right" }}>Actions</span>
        </Box>

        {/* Scrollable list */}
        <Box
          ref={scrollRef}
          onScroll={handleScroll}
          sx={{ maxHeight: 8 * 64, overflowY: "auto" }}
        >
          {users.map((user, index) => {
            const colors = roleColor(user.role);

            return (
              <Box
                key={user.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "60px 2fr 3fr 2fr 1fr",
                  alignItems: "center",
                  px: 2,
                  py: 1.5,
                  borderTop: "1px dashed #E0E0E0",
                  fontSize: 15,
                }}
              >
                <Typography>{index + 1}</Typography>

                <Typography fontWeight={500}>
                  {user.name || "—"}
                </Typography>

                <Typography color="text.secondary">
                  {user.email}
                </Typography>

                <Chip
                  label={user.role}
                  size="small"
                  sx={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                    fontWeight: 500,
                    width: "fit-content",
                  }}
                />

                <Box sx={{ textAlign: "right" }}>
                  <IconButton sx={{ color: "#5E35B1" }}>
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton sx={{ color: "#5E35B1" }}>
                    <DeleteOutlineIcon />
                  </IconButton>
                </Box>
              </Box>
            );
          })}

          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
              <CircularProgress size={28} />
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
