import { useEffect, useState, useCallback, useMemo } from "react";
import Head from "next/head";
import { Container, Row, Col } from "react-bootstrap";
import {
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Typography,
  Stack,
  Fab,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { motion } from "framer-motion";

import AppNavbar from "../components/AppNavbar";
import TaskList from "../components/TaskList";
import TaskFormModal from "../components/TaskFormModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import StatsHeader from "../components/StatsHeader";
import SearchFilterBar from "../components/SearchFilterBar";
import taskService from "../services/taskService";
import { emptyTask, isOverdue } from "../models/Task";

const priorityRank = { High: 0, Medium: 1, Low: 2 };

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(emptyTask);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
    action: null,
  });

  const showSnackbar = (message, severity = "success", action = null) =>
    setSnackbar({ open: true, message, severity, action });

  const closeSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks. Is the backend server running on port 5000?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ---------- Add / Edit ----------
  const openAddForm = () => {
    setActiveTask(emptyTask);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setActiveTask(task);
    setFormOpen(true);
  };

  const closeForm = () => setFormOpen(false);

  const handleSaveTask = async (taskData) => {
    try {
      if (taskData.id) {
        const updated = await taskService.updateTask(taskData.id, taskData);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
        showSnackbar("Task updated", "success");
      } else {
        const created = await taskService.createTask(taskData);
        setTasks((prev) => [...prev, created]);
        showSnackbar("Task created", "success");
      }
      setFormOpen(false);
    } catch (err) {
      console.error(err);
      showSnackbar("Something went wrong while saving the task", "error");
    }
  };

  // ---------- Toggle complete ----------
  const handleToggleComplete = async (task) => {
    try {
      const updated = await taskService.updateTask(task.id, {
        ...task,
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      console.error(err);
      showSnackbar("Could not update task status", "error");
    }
  };

  // ---------- Delete (with undo) ----------
  const requestDelete = (task) => setDeleteTarget(task);
  const cancelDelete = () => setDeleteTarget(null);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const removed = deleteTarget;
    try {
      await taskService.deleteTask(removed.id);
      setTasks((prev) => prev.filter((t) => t.id !== removed.id));
      showSnackbar(`Deleted "${removed.title}"`, "info", {
        label: "Undo",
        onClick: async () => {
          try {
            const restored = await taskService.createTask({
              title: removed.title,
              description: removed.description,
              completed: removed.completed,
              priority: removed.priority,
              dueDate: removed.dueDate,
            });
            setTasks((prev) => [...prev, restored]);
            closeSnackbar();
          } catch (err) {
            console.error(err);
          }
        },
      });
    } catch (err) {
      console.error(err);
      showSnackbar("Could not delete task", "error");
    } finally {
      setDeleteTarget(null);
    }
  };

  // ---------- Derived: filtered + sorted list, and stats ----------
  const visibleTasks = useMemo(() => {
    let list = [...tasks];

    if (status === "Active") list = list.filter((t) => !t.completed);
    if (status === "Completed") list = list.filter((t) => t.completed);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.title?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "Priority":
        list.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);
        break;
      case "Due date":
        list.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      case "Alphabetical":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        list.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return list;
  }, [tasks, search, status, sortBy]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const active = total - completed;
    const overdue = tasks.filter(isOverdue).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, active, overdue, percent };
  }, [tasks]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ minHeight: "100vh" }}
    >
      <Head>
        <title>Task Manager</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <AppNavbar />

      <Container className="py-4">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Row className="mb-3 align-items-end">
            <Col xs={12} md={8}>
              <Typography variant="h5">Your focus, today</Typography>
              <Typography variant="body2" color="text.secondary">
                {stats.total === 0
                  ? "No tasks yet"
                  : `${stats.completed} of ${stats.total} completed`}
              </Typography>
            </Col>
            <Col
              xs={12}
              md={4}
              className="d-flex justify-content-md-end align-items-start mt-3 mt-md-0"
            >
              <Button variant="contained" disableElevation startIcon={<AddIcon />} onClick={openAddForm}>
                Add Task
              </Button>
            </Col>
          </Row>
        </motion.div>

        {!loading && !error && tasks.length > 0 && <StatsHeader stats={stats} />}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Stack alignItems="center" sx={{ py: 6 }}>
            <CircularProgress />
          </Stack>
        ) : (
          <>
            {tasks.length > 0 && (
              <SearchFilterBar
                search={search}
                onSearchChange={setSearch}
                status={status}
                onStatusChange={setStatus}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            )}
            <TaskList
              tasks={visibleTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={openEditForm}
              onDelete={requestDelete}
            />
          </>
        )}
      </Container>

      {/* Floating action button — mobile-friendly add shortcut */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 18 }}
        style={{ position: "fixed", bottom: 24, right: 24, zIndex: 10 }}
      >
        <Fab color="primary" onClick={openAddForm} sx={{ display: { xs: "flex", md: "none" } }}>
          <AddIcon />
        </Fab>
      </motion.div>

      <TaskFormModal
        open={formOpen}
        onClose={closeForm}
        onSave={handleSaveTask}
        initialTask={activeTask}
      />

      <ConfirmDeleteModal
        show={Boolean(deleteTarget)}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
        taskTitle={deleteTarget?.title}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={closeSnackbar}
          severity={snackbar.severity}
          variant="filled"
          action={
            snackbar.action && (
              <Button color="inherit" size="small" onClick={snackbar.action.onClick}>
                {snackbar.action.label}
              </Button>
            )
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </motion.div>
  );
}
