import { useEffect, useState, forwardRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  MenuItem,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import { PRIORITIES, emptyTask } from "../models/Task";

const MotionPaper = motion.div;

// Custom transition so the modal scales + fades in rather than MUI's default slide
const Transition = forwardRef(function Transition(props, ref) {
  const { children, ...rest } = props;
  return (
    <MotionPaper
      ref={ref}
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionPaper>
  );
});

export default function TaskFormModal({ open, onClose, onSave, initialTask }) {
  const [form, setForm] = useState(emptyTask);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initialTask || emptyTask);
    setErrors({});
  }, [initialTask, open]);

  const handleChange = (field) => (e) => {
    const value = field === "completed" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title || form.title.trim() === "") {
      newErrors.title = "Title is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
  };

  const isEditing = Boolean(form.id);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      TransitionComponent={Transition}
      PaperProps={{ sx: { borderRadius: "16px" } }}
    >
      <DialogTitle sx={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700 }}>
        {isEditing ? "Edit Task" : "Add New Task"}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <TextField
            label="Title"
            value={form.title}
            onChange={handleChange("title")}
            error={Boolean(errors.title)}
            helperText={errors.title}
            fullWidth
            autoFocus
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={handleChange("description")}
            fullWidth
            multiline
            minRows={3}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              select
              label="Priority"
              value={form.priority}
              onChange={handleChange("priority")}
              fullWidth
            >
              {PRIORITIES.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Due date"
              type="date"
              value={form.dueDate || ""}
              onChange={handleChange("dueDate")}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(form.completed)}
                onChange={handleChange("completed")}
                color="success"
              />
            }
            label="Completed"
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disableElevation>
          {isEditing ? "Save Changes" : "Add Task"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
