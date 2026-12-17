-- Neon Arcade practice. Start with an empty arcade-trial.db.
-- Run one statement at a time, in order.
PRAGMA foreign_keys = ON;
SELECT * FROM pragma_foreign_keys;

-- Step 1
CREATE TABLE players (
  id INTEGER PRIMARY KEY,
  alias TEXT NOT NULL UNIQUE
    CHECK(length(trim(alias)) BETWEEN 2 AND 12),
  credits INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(credits) = 'integer'
          AND credits BETWEEN 0 AND 20)
);
SELECT name, type FROM pragma_table_info('players');

-- Step 2
CREATE TABLE games (
  id INTEGER PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  price REAL NOT NULL CHECK(price > 0)
);
SELECT name FROM sqlite_schema WHERE type = 'table';

-- Step 3
CREATE TABLE scores (
  id INTEGER PRIMARY KEY,
  player_id INTEGER NOT NULL REFERENCES players(id),
  game_id INTEGER NOT NULL REFERENCES games(id),
  points INTEGER NOT NULL
    CHECK(typeof(points) = 'integer' AND points >= 0)
);
SELECT "from", "table", "to"
FROM pragma_foreign_key_list('scores');

-- Step 4
INSERT INTO players (id, alias, credits)
VALUES (1,'Nova',3), (2,'Pip',8);

INSERT INTO players (id, alias)
VALUES (3,'Echo');

INSERT INTO games (id, title, price)
VALUES (10,'Orbit',1.50), (20,'Drift',2.00);

SELECT * FROM players;
SELECT * FROM games;

-- Step 5
INSERT INTO scores (id, player_id, game_id, points)
VALUES (3, 1, 20, 70);

SELECT players.alias, games.title, scores.points
FROM scores
JOIN players ON scores.player_id = players.id
JOIN games ON scores.game_id = games.id;
