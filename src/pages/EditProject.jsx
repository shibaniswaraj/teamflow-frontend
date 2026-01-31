import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import { fetchProjectById, updateProject } from "../api/projectApi";
import { fetchMembers } from "../api/userApi";
import { useAuth } from "../auth/useAuth";

export default function EditProject() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { auth } = useAuth();

  const [name, setName] = useState("");
  const [managerId, setManagerId] = useState("");
  const [members, setMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProject() {
      try {
        // 🔹 Load project
        const project = await fetchProjectById(projectId);

        setName(project.name);
        setManagerId(project.managerId || "");
        setSelectedMembers(project.memberIds || []);

        // 🔹 MANAGER can edit members → fetch MEMBER list
        if (auth.role === "MANAGER") {
          const memberList = await fetchMembers();
          setMembers(memberList);
        }
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [projectId, auth.role]);

  const handleSave = async () => {
    try {
      const payload = {
        name,
      };

      // 👑 ADMIN can reassign manager
      if (auth.role === "ADMIN") {
        payload.managerId = managerId;
      }

      // 🧑‍💼 MANAGER can update members
      if (auth.role === "MANAGER") {
        payload.memberIds = selectedMembers;
      }

      await updateProject(projectId, payload);
      navigate("/projects");
    } catch (err) {
      console.error(err.message);
    }
  };

  if (loading) return null;

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
      <Paper sx={{ width: 520, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          Edit Project
        </Typography>

        {/* Project name */}
        <TextField
          label="Project Name"
          fullWidth
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 3 }}
        />

        {/* MANAGER → member multi-select */}
        {auth.role === "MANAGER" && (
          <>
            <Typography variant="subtitle2" mb={1}>
              Project Members
            </Typography>

            <Select
              multiple
              fullWidth
              value={selectedMembers}
              onChange={(e) => setSelectedMembers(e.target.value)}
              renderValue={(selected) =>
                members
                  .filter((m) => selected.includes(m.id))
                  .map((m) => m.name)
                  .join(", ")
              }
            >
              {members.map((member) => (
                <MenuItem key={member.id} value={member.id}>
                  <Checkbox checked={selectedMembers.includes(member.id)} />
                  <ListItemText
                    primary={member.name}
                    secondary={member.email}
                  />
                </MenuItem>
              ))}
            </Select>
          </>
        )}

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            mt: 4,
          }}
        >
          <Button onClick={() => navigate("/projects")}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave}>
            Save Changes
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
