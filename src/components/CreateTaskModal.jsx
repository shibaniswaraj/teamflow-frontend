import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  MenuItem,
  Box
} from "@mui/material";
import { useEffect, useState } from "react";
import { createTask, updateTask } from "../api/taskApi";

export default function CreateTaskModal({
  open,
  onClose,
  projectId,
  members,
  onCreated,
  task // 👈 present = edit mode
}) {
  const isEdit = Boolean(task);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");

  // ✅ validation state
  const [titleError, setTitleError] = useState(false);

  // ✅ FIX: sync state when editing a task
  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setAssignedUserId(task.assignedUserId || "");
    } else {
      // create mode → reset
      setTitle("");
      setDescription("");
      setAssignedUserId("");
    }

    // reset validation every open
    setTitleError(false);
  }, [task, open]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setTitleError(true);
      return;
    }

    const payload = {
      title,
      description,
      assignedUserId: assignedUserId || null
    };

    const result = isEdit
      ? await updateTask(task.id, payload)
      : await createTask({ ...payload, projectId });

    onCreated(result);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
    >
      <DialogTitle>
        {isEdit ? "Edit Task" : "Create Task"}
      </DialogTitle>

      <DialogContent>
        <TextField
          label="Title"
          fullWidth
          required
          margin="normal"
          value={title}
          error={titleError}
          helperText={titleError ? "Title is required" : ""}
          onChange={e => {
            setTitle(e.target.value);
            if (titleError) setTitleError(false);
          }}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <TextField
          select
          label="Assign to"
          fullWidth
          margin="normal"
          value={assignedUserId}
          onChange={e => setAssignedUserId(e.target.value)}
        >
          <MenuItem value="">Unassigned (Backlog)</MenuItem>
          {members.map(m => (
            <MenuItem key={m.id} value={m.id}>
              {m.name}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <Button variant="contained" onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Create"}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
