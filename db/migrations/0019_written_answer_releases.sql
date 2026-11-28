CREATE TABLE IF NOT EXISTS written_answer_releases (
  stream TEXT NOT NULL CHECK (stream IN ('collective','hypothetical')),
  threshold INTEGER NOT NULL CHECK (threshold >= 100),
  upper_id INTEGER NOT NULL CHECK (upper_id > 0),
  published_at TEXT NOT NULL,
  PRIMARY KEY (stream, threshold)
);
