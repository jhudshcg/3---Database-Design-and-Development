-- Neon Arcade. Start with an empty import-trial.db. Run one step at a time.

PRAGMA foreign_keys=ON;

CREATE TABLE raw_plays (
  play_id INTEGER, player_id INTEGER, alias TEXT, points INTEGER
);

-- STOP. Import arcade-plays.csv into raw_plays with its header as column names.

-- Check four rows, including two copies of play 43. Keep the raw rows for comparison.

SELECT play_id, player_id, quote(alias) AS name, points FROM raw_plays;

-- The quotes reveal spaces around Jet. Preview the player records.
SELECT player_id, TRIM(alias) AS alias FROM raw_plays;
SELECT DISTINCT player_id, TRIM(alias) AS alias FROM raw_plays;

-- Check the two names. Use the same SELECT to fill the new table.

CREATE TABLE players (
  id INTEGER PRIMARY KEY, alias TEXT NOT NULL UNIQUE
);
INSERT INTO players (id, alias)
SELECT DISTINCT player_id, TRIM(alias)
FROM raw_plays;

SELECT * FROM players;

-- Compare these previews. Which one loses a real play? Why?
SELECT DISTINCT player_id, points FROM raw_plays;
SELECT DISTINCT play_id, player_id, points FROM raw_plays;

-- Insert each play once. Both 41 and 43 should survive.
CREATE TABLE plays (
  id INTEGER PRIMARY KEY,
  player_id INTEGER NOT NULL REFERENCES players(id),
  points INTEGER NOT NULL
);

INSERT INTO plays (id, player_id, points)
SELECT DISTINCT play_id, player_id, points
FROM raw_plays;

SELECT * FROM plays;
SELECT COUNT(*) AS source_rows FROM raw_plays;
SELECT COUNT(*) AS saved_plays FROM plays;

-- Explain the difference. Now check each score against the file.

SELECT plays.id, players.alias, plays.points
FROM plays JOIN players ON plays.player_id = players.id ORDER BY plays.id;

-- Expect two players and three plays. Check both scores for Jet.
