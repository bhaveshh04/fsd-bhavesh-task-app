import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Chip,
  Tooltip,
  Typography,
  Box,
  useTheme,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventIcon from "@mui/icons-material/Event";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { isOverdue } from "../models/Task";

const priorityColor = {
  High: "error",
  Medium: "warning",
  Low: "success",
};

const MotionRow = motion(TableRow);

export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  const theme = useTheme();

  if (!tasks || tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{ textAlign: "center", padding: "64px 16px" }}
      >
        <Typography variant="h6" color="text.secondary" sx={{ fontFamily: "Space Grotesk" }}>
          Nothing here yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add a task to start building your focus list.
        </Typography>
      </motion.div>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: "14px" }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: theme.palette.background.default }}>
            <TableCell padding="checkbox">Done</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Due</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <AnimatePresence initial={false}>
            {tasks.map((task, i) => {
              const overdue = isOverdue(task);
              return (
                <MotionRow
                  key={task.id}
                  hover
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={Boolean(task.completed)}
                      onChange={() => onToggleComplete(task)}
                      color="success"
                    />
                  </TableCell>
                  <TableCell className={task.completed ? "task-completed" : ""}>
                    {task.title}
                  </TableCell>
                  <TableCell
                    className={task.completed ? "task-completed" : ""}
                    sx={{ maxWidth: 280, color: "text.secondary" }}
                  >
                    {task.description || "—"}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={task.priority || "Medium"}
                      color={priorityColor[task.priority] || "default"}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    {task.dueDate ? (
                      <Box
                        className="mono"
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          fontSize: 12.5,
                          color: overdue ? "error.main" : "text.secondary",
                          fontWeight: overdue ? 600 : 400,
                        }}
                      >
                        <EventIcon sx={{ fontSize: 14 }} />
                        {format(new Date(task.dueDate), "MMM d")}
                        {overdue && (
                          <Chip
                            label="Overdue"
                            color="error"
                            size="small"
                            sx={{ ml: 0.5, height: 18, fontSize: 10 }}
                          />
                        )}
                      </Box>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        —
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit">
                      <IconButton onClick={() => onEdit(task)} size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton onClick={() => onDelete(task)} size="small" color="error">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </MotionRow>
              );
            })}
          </AnimatePresence>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
