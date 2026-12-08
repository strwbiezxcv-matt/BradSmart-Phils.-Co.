CREATE TABLE IF NOT EXISTS busbar_standard (
  type TEXT NOT NULL,
  pole INTEGER NOT NULL,
  frame INTEGER NOT NULL,
  breaker_to_breaker REAL NOT NULL,
  lugs_termination REAL NOT NULL,
  bending REAL NOT NULL,
  contingency REAL NOT NULL,
  total_length REAL NOT NULL,
  last_branch_extension REAL NOT NULL,
  main_to_branches REAL NOT NULL,
  PRIMARY KEY (type, pole, frame)
);

CREATE TABLE IF NOT EXISTS panel_clearances (
  family TEXT PRIMARY KEY,
  top_to_main_lugs REAL NOT NULL,
  side_to_branch_lugs REAL NOT NULL,
  last_branch_extension REAL NOT NULL,
  main_bus_to_grounding_bus REAL NOT NULL,
  grounding_bus_to_bottom REAL NOT NULL,
  main_to_first_branch REAL NOT NULL,
  offset REAL NOT NULL,
  branch_breaker_to_breaker REAL NOT NULL,
  minimum_depth TEXT NOT NULL CHECK (json_valid(minimum_depth))
);
