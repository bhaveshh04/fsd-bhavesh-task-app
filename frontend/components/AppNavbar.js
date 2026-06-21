import { Navbar, Container } from "react-bootstrap";
import { IconButton, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import ChecklistRtlIcon from "@mui/icons-material/ChecklistRtl";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorMode } from "../styles/ColorModeContext";

export default function AppNavbar() {
  const theme = useTheme();
  const { mode, toggleMode } = useColorMode();

  return (
    <Navbar
      expand="lg"
      style={{
        backgroundColor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container className="d-flex justify-content-between align-items-center py-2">
        <Navbar.Brand
          href="#"
          className="d-flex align-items-center gap-2 fw-bold"
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            color: theme.palette.text.primary,
            fontSize: "1.15rem",
          }}
        >
          <motion.span
            initial={{ rotate: -10, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ display: "inline-flex", color: theme.palette.primary.main }}
          >
            <ChecklistRtlIcon />
          </motion.span>
          Task Manager
        </Navbar.Brand>

        <IconButton onClick={toggleMode} size="small" sx={{ color: "text.primary" }}>
          <motion.div
            key={mode}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ display: "flex" }}
          >
            {mode === "dark" ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </motion.div>
        </IconButton>
      </Container>
    </Navbar>
  );
}
