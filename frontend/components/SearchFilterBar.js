import {
  TextField,
  InputAdornment,
  ToggleButtonGroup,
  ToggleButton,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { STATUS_FILTERS, SORT_OPTIONS } from "../models/Task";

export default function SearchFilterBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortChange,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        alignItems: "center",
        mb: 3,
      }}
    >
      <TextField
        placeholder="Search tasks…"
        size="small"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ flex: "1 1 220px" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />

      <ToggleButtonGroup
        value={status}
        exclusive
        size="small"
        onChange={(e, val) => val && onStatusChange(val)}
      >
        {STATUS_FILTERS.map((s) => (
          <ToggleButton key={s} value={s} sx={{ px: 2, textTransform: "none" }}>
            {s}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <Select
        size="small"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        sx={{ minWidth: 160 }}
      >
        {SORT_OPTIONS.map((opt) => (
          <MenuItem key={opt} value={opt}>
            Sort: {opt}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}
