import { useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { Row, Col } from "react-bootstrap";

const RADIUS = 42;
const CIRC = 2 * Math.PI * RADIUS;

function FocusRing({ percent }) {
  const theme = useTheme();
  const offset = CIRC - (percent / 100) * CIRC;

  return (
    <svg width="104" height="104" viewBox="0 0 104 104">
      <circle
        cx="52"
        cy="52"
        r={RADIUS}
        fill="none"
        stroke={theme.palette.divider}
        strokeWidth="8"
      />
      <motion.circle
        cx="52"
        cy="52"
        r={RADIUS}
        fill="none"
        stroke={theme.palette.success.main}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        transform="rotate(-90 52 52)"
        initial={{ strokeDashoffset: CIRC }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
      <text
        x="52"
        y="48"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill={theme.palette.text.primary}
      >
        {percent}%
      </text>
      <text
        x="52"
        y="66"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        fill={theme.palette.text.secondary}
      >
        FOCUS
      </text>
    </svg>
  );
}

function StatCard({ label, value, accent, index }) {
  const theme = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08 * index, ease: "easeOut" }}
      style={{
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 14,
        padding: "16px 18px",
        height: "100%",
      }}
    >
      <div
        className="mono"
        style={{ fontSize: 11, color: theme.palette.text.secondary, letterSpacing: 1 }}
      >
        {label.toUpperCase()}
      </div>
      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontWeight: 700,
          fontSize: 30,
          color: accent || theme.palette.text.primary,
          lineHeight: 1.3,
        }}
      >
        {value}
      </div>
    </motion.div>
  );
}

export default function StatsHeader({ stats }) {
  const theme = useTheme();
  const { total, completed, active, overdue, percent } = stats;

  return (
    <Row className="g-3 align-items-stretch mb-4">
      <Col xs={12} md={3}>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 14,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px",
          }}
        >
          <FocusRing percent={percent} />
        </motion.div>
      </Col>
      <Col xs={6} md={3}>
        <StatCard label="Total tasks" value={total} index={0} />
      </Col>
      <Col xs={6} md={3}>
        <StatCard
          label="Completed"
          value={completed}
          accent={theme.palette.success.main}
          index={1}
        />
      </Col>
      <Col xs={6} md={3}>
        <StatCard
          label="Overdue"
          value={overdue}
          accent={overdue > 0 ? theme.palette.error.main : undefined}
          index={2}
        />
      </Col>
    </Row>
  );
}
