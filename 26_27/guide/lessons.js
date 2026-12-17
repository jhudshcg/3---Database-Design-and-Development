// Shared practice records for the browser and the downloadable arcade.db.
const seed = `PRAGMA foreign_keys=ON;
CREATE TABLE players(
 id INTEGER PRIMARY KEY,
 alias TEXT NOT NULL UNIQUE CHECK(length(trim(alias)) BETWEEN 2 AND 12),
 credits INTEGER NOT NULL DEFAULT 0 CHECK(typeof(credits)='integer' AND credits BETWEEN 0 AND 20)
);
CREATE TABLE games(id INTEGER PRIMARY KEY, title TEXT UNIQUE NOT NULL, price REAL NOT NULL CHECK(price>0));
CREATE TABLE scores(
 id INTEGER PRIMARY KEY,
 player_id INTEGER NOT NULL REFERENCES players(id),
 game_id INTEGER NOT NULL REFERENCES games(id),
 points INTEGER NOT NULL CHECK(typeof(points)='integer' AND points>=0)
);
INSERT INTO players VALUES (1,'Nova',3),(2,'Pip',8),(3,'Echo',5),(4,'Neo',0);
INSERT INTO games VALUES (10,'Orbit',1.5),(20,'Drift',2.0),(30,'Glitch',0.75);
INSERT INTO scores VALUES (1,1,10,80),(2,2,20,40),(3,1,20,70),(4,3,10,90),(5,2,10,100),(6,1,30,60);
CREATE TABLE raw_games(title TEXT);
INSERT INTO raw_games VALUES ('Orbit'),('Drift'),(' Orbit '),('Orbit');`;
const P='SELECT * FROM players;', G='SELECT * FROM games;', S='SELECT * FROM scores;';
const lessons=[];
function lesson(id,stage,title,info,frames,starter,challenge,hint,expected,check=''){
 lessons.push({id,stage,title,info,frames,starter,challenge,hint,expected,check});
}
// Each frame uses a real query. Highlights refer to the row or column in that result.
lesson('tables','start','Read a table',
'SQL stands for Structured Query Language. Use SELECT to choose fields and FROM to name the table. The star (*) asks for every field.',
[[P,'The players table holds four records. Each record describes one player.','r1'],
 [P,'A field is a column. The credits field shows the current balance. One credit is worth 25p.','c2'],
 ['SELECT alias FROM players;','Choose a field to return just that column. The original table stays intact.','c0']],
P,'Run the example. Replace the star with the field names to show only alias and credits, in that order.',
'Use a comma between field names. The star asks for every field.',[['Nova',3],['Pip',8],['Echo',5],['Neo',0]]);
lesson('types','start','Choose a data type',
'TEXT holds names and codes. INTEGER holds whole numbers. REAL holds numbers with a fractional part. NULL means a missing value. SQLite can convert a value to suit a field. Use checks when the type matters.',
[[G,'The game title is text. Is 2 in the price column a whole number or a price shown without its decimal places?','c1'],[G,'Prices can include part of a pound.','c2'],["SELECT title, typeof(title) AS stored_as FROM games;","typeof shows how SQLite stored a particular value.",'c1']],
"SELECT title, typeof(title) AS stored_as\nFROM games;",'Keep the title. Change the type check to find how SQLite stores each price.',
'Look inside the brackets. Leave the first field as it is.',[['Orbit','real'],['Drift','real'],['Glitch','real']]);
lesson('links','design','Follow a key',
'A primary key (PK) identifies a single record. A foreign key (FK) refers to a record in another table. Several scores can belong to one player. The player’s name only needs storing once.',
[[P,'Find Nova’s primary key in players.','r0'],[S,'Find that same value in player_id. It can occur more than once.','c1'],
 ['SELECT game_id, points FROM scores WHERE player_id=1;','These scores all link to Nova. Which games did Nova play?','c0'],[G,'Follow game_id back to the key in games.','c0']],
'SELECT game_id, points FROM scores\nWHERE player_id = 1;','Use the demo to find Pip’s ID. Show only Pip’s games and points.',
'Change the value in the WHERE condition. Use the player key, not a score number.',[[20,40],[10,100]]);
const prizeFields = "SELECT name, type, pk FROM pragma_table_info('practice_prizes');";
const makePrizes = `CREATE TABLE practice_prizes (
  id INTEGER PRIMARY KEY,
  label TEXT NOT NULL
);`;
const addPrize = "INSERT INTO practice_prizes VALUES (1, 'Badge');";
const prizeRows = 'SELECT * FROM practice_prizes;';
const listTables = "SELECT name FROM sqlite_master\nWHERE type = 'table' ORDER BY name;";
lesson('create','build','Create a table',
'The arcade wants to offer prizes. CREATE TABLE defines a table and its fields. The database structure is its schema. Give each field a name and a type. Separate the fields with commas.',
[["SELECT name, type, pk FROM pragma_table_info('games');",'First inspect a familiar table. The field with pk = 1 identifies each game. Which field could identify a prize?','r0'],
 [makePrizes+'\n'+prizeFields,'Create a table for a trial. The SELECT below it reads the field definitions. Each prize needs an ID and a label.','r1'],
 [prizeRows,'SELECT * asks for the actual prizes. Why can you see two headings but no prizes?'],
 [addPrize+'\n'+prizeRows,'INSERT adds the first record. Match each value to its field. Where could we store the cost in credits?','r0']],
"CREATE TABLE prizes (\n  id INTEGER PRIMARY KEY,\n  label TEXT NOT NULL\n);\nSELECT name, type FROM pragma_table_info('prizes');",
'Add a field called cost to the prizes table. Prizes cost whole arcade credits. Run the statements together.',
'Put a comma after the existing label definition. Give the new field a suitable type.',[['id','INTEGER'],['label','TEXT'],['cost','INTEGER']],
"SELECT name, type FROM pragma_table_info('prizes');");
lesson('drop','build','Remove a row or a whole table?',
'The arcade has finished trying out prizes. DELETE can remove one record. DROP TABLE removes the table itself and every record in it. Try this only on the disposable practice table.',
[[prizeRows,'The trial has two prizes. The badges have run out. Which ID should staff remove?','r0'],
 ['DELETE FROM practice_prizes WHERE id = 1;\n'+prizeRows,'The sticker is still available. Could staff add a new prize without creating the table again?','r0'],
 [listTables,'SQLite keeps a list of tables in sqlite_master. Find practice_prizes. The trial has now ended and staff want to discard the whole trial table.','r2'],
 ['DROP TABLE practice_prizes;\n'+listTables,'Compare the two lists. Which table has gone? What happened to the sticker?']],
"DELETE FROM practice_prizes WHERE id = 1;\n"+listTables,
'Run the example and check the list. Replace the first statement so the whole trial table disappears. Keep the SELECT to check the other four tables remain.',
'Use DROP TABLE followed by the trial table name. A whole table has no WHERE condition.',
[['games'],['players'],['raw_games'],['scores']],listTables);
lessons.at(-1).setup=seed+'\n'+makePrizes+'\n'+addPrize+"\nINSERT INTO practice_prizes VALUES (2, 'Sticker');";
lesson('protect','build','Protect a link',
'A foreign key can stop records pointing to a missing player. REFERENCES names the table and field to check. A player can choose a favourite game. UNIQUE stops a second favourite for the same player.',
[[P,'Player 1 is Nova. Which game IDs can we use?','c0'],[G,'Only the IDs shown here refer to real games.','c0'],
 ['SELECT id, title FROM games WHERE id=99;', 'No matching game. Predict what will happen when you try saving 99 as a favourite below.']],
`CREATE TABLE favourites (
  player_id INTEGER NOT NULL UNIQUE REFERENCES players(id),
  game_id INTEGER NOT NULL REFERENCES games(id)
);
INSERT INTO favourites VALUES (1, 99);
SELECT * FROM favourites;`,
'Try the example. Why does it fail? Change it so Nova chooses Drift. Run both statements and the final SELECT together.',
'The first value identifies a player. Look up the second value in the games table in the demo.',[[1,20]]);
lesson('rules','build','Test a validation rule',
'NOT NULL requires a value. UNIQUE stops repeats. CHECK tests a condition. Our credits rule allows whole numbers from 0 to 20. An expected rejection is a successful test.',
[[P,'Start with the stored values.','r0'],["SELECT 20 AS credits, 20 BETWEEN 0 AND 20 AS allowed;","1 means true. This value is on the upper boundary.",'c1'],
 ["SELECT 21 AS credits, 21 BETWEEN 0 AND 20 AS allowed;","0 means false. The CHECK rule rejects this value.",'c1']],
"INSERT INTO players(alias, credits)\nVALUES ('Sol', 25);\n"+P,'Run the invalid example. Then change the credits to the highest allowed value and run it again.',
'The upper boundary is included. Keep Sol as the new player.',[[20]],"SELECT credits FROM players WHERE alias='Sol'");
lesson('insert','build','Add a record',
'CRUD means create, read, update and delete. INSERT creates a row. Field names and values must match in order. Use single quotes around text. If credits is omitted, its default is 0.',
[[P,'Check the current names before adding another.'],["INSERT INTO players(alias) VALUES ('Ray'); "+P,'SQLite gives Ray a new ID and uses the default credits.','r4'],["INSERT INTO players(alias,credits) VALUES ('Ray',2); "+P,'In a fresh copy, supply 2 for Ray. This is an alternative to the previous insert.','r4']],
"INSERT INTO players(alias, credits)\nVALUES ('Ray', 2);\n"+P,'Add a new player called Moss with 6 credits instead of Ray.',
'Change both values. Leave the SELECT so you can see the new record.',[['Moss',6]],'SELECT alias, credits FROM players WHERE id>4');
lesson('clean','build','Clean imported data',
'CSV files can hide spaces and duplicate records. TRIM removes spaces from either end of text. DISTINCT returns each different result once. Inspect the original before deciding what to keep.',
[["SELECT quote(title) AS raw, length(title) AS letters FROM raw_games;","Can you spot why two titles that look alike have different lengths?",'r2'],
 ["SELECT TRIM(title) AS title FROM raw_games;",'The spaces have gone. Repeated titles remain.','c0'],
 ["SELECT DISTINCT TRIM(title) AS title FROM raw_games;","A catalogue needs one entry for each title. A log of plays could need all four rows.",null,"How could you show each title once? Reveal the SQL when you’re ready."]],
"SELECT TRIM(title) AS title\nFROM raw_games ORDER BY title;",
'Return the cleaned titles once each, still in alphabetical order. Leave the source rows untouched.',
'Use a keyword just after SELECT. Deleting repeated rows could lose useful information.',[['Drift'],['Orbit']]);
// Import practice runs in a separate, empty database. These are the rows in arcade-plays.csv.
const rawSchema=`CREATE TABLE raw_plays (
  play_id INTEGER, player_id INTEGER, alias TEXT, points INTEGER
);`;
const rawRows=`INSERT INTO raw_plays VALUES
  (41, 7, ' Jet ', 60), (42, 9, 'Fox', 80),
  (43, 7, 'Jet', 60), (43, 7, 'Jet', 60);`;
const makePeople=`CREATE TABLE players (
  id INTEGER PRIMARY KEY, alias TEXT NOT NULL UNIQUE
);`;
const makePlays=`CREATE TABLE plays (
  id INTEGER PRIMARY KEY,
  player_id INTEGER NOT NULL REFERENCES players(id),
  points INTEGER NOT NULL
);`;
const transferPeople=`INSERT INTO players (id, alias)
SELECT DISTINCT player_id, TRIM(alias)
FROM raw_plays;`;
const transferPlays=`INSERT INTO plays (id, player_id, points)
SELECT DISTINCT play_id, player_id, points
FROM raw_plays;`;
const importSeed='PRAGMA foreign_keys=ON;\n'+rawSchema+'\n'+rawRows;
const firstHalf=makePeople+'\n'+transferPeople;
const transfer=firstHalf+'\n'+makePlays+'\n'+transferPlays;
const checkImport=`SELECT plays.id, players.alias, plays.points
FROM plays JOIN players ON plays.player_id = players.id`;
const inspectRaw="SELECT play_id, player_id, quote(alias) AS name, points\nFROM raw_plays;";
const tidyNames="SELECT player_id, TRIM(alias) AS alias\nFROM raw_plays;";
const uniqueNames=tidyNames.replace('SELECT','SELECT DISTINCT');
lesson('import','build','From CSV to linked tables',
'The arcade needs a list of players and a log of every play. The browser has put a copy of the CSV in raw_plays. This spare table lets us check the file before we change the main tables.',
[[inspectRaw,'Read one line across. The quotes make the spaces around Jet visible. Which play number occurs twice?','c0'],
 [tidyNames,'Pick the two fields needed for a player. TRIM removes spaces at the ends of a name in this result. Has it removed any rows?','c1'],
 [uniqueNames,'DISTINCT compares the whole combination you selected. Player 7 and Jet now match on three rows. How many player records do we need?','r0'],
 [firstHalf+'\nSELECT * FROM players;', 'CREATE makes the empty table. INSERT INTO says where the data goes. The SELECT you just tried supplies the values in order. Follow player_id into id.','c0'],
 ['SELECT DISTINCT player_id, points\nFROM raw_plays;', 'A mistake to spot. Jet earned 60 twice. Which field did we leave out that could tell the two attempts apart?','r0'],
 ['SELECT DISTINCT play_id, player_id, points\nFROM raw_plays;', 'Include play_id. Plays 41 and 43 both count. Compare all the original fields for the two copies of 43 before keeping just one.','c0'],
 [makePlays+'\n'+transferPlays+'\nSELECT * FROM plays;', 'The player records exist, so each play can now point to one of them. Which two plays refer to player 7?','c1'],
 [checkImport+'\nORDER BY plays.id;', 'Check against the file. Can you trace both of Jet’s 60s? Keeping the original lets you explain why the fourth line did not become a fourth play.','c1']],
transfer+'\n'+checkImport+'\nORDER BY plays.id;',
'Run the transfer. Then filter the final query to show only player 7’s plays, in play ID order. Check that both 60s survive.',
'Put a WHERE condition on plays.player_id before ORDER BY. Keep both INSERT statements.',
[[41,'Jet',60],[43,'Jet',60]]);
lessons.at(-1).setup=importSeed;
// Frame labels, comparison frame and SQL to emphasise at each step.
lessons.at(-1).walk=[
 ['Inspect the file',null,'quote'],['Trim the names',0,'TRIM'],['Keep one per player',1,'DISTINCT'],
 ['Fill players',2,'INSERT INTO','SELECT DISTINCT'],['Spot the lost play',0,'DISTINCT'],
 ['Keep the play ID',4,'play_id'],['Fill plays',5,'REFERENCES','INSERT INTO'],['Check the links',0,'JOIN','ON']
];


lesson('filter','report','Filter and sort results',
'WHERE keeps rows that meet a condition. LIKE matches a pattern. N% means N followed by any number of characters. An underscore matches one character.',
[[P,'Start with every player. Which two names begin with N?'],
 ["SELECT * FROM players WHERE alias LIKE 'N%';",'LIKE keeps Nova and Neo. Which of them has credits left?','c1'],
 ["SELECT * FROM players WHERE alias LIKE 'N%' AND credits > 0;",'AND needs both conditions. Only Nova qualifies.','r0'],
 ["SELECT * FROM players WHERE alias LIKE 'N%' OR credits > 0;",'OR needs at least one condition. Neo qualifies by name. Pip and Echo qualify by balance.'],
 ["SELECT * FROM players WHERE alias NOT LIKE 'N%' ORDER BY credits DESC;",'NOT reverses the name test. ORDER BY sorts the two remaining players. DESC puts the higher balance first.','c2']],
'SELECT alias, credits FROM players\nWHERE credits >= 3\nORDER BY credits ASC;','Show players with at least 5 credits, highest balance first.',
'Check the cut-off and the direction. ASC sorts in ascending order.',[['Pip',8],['Echo',5]]);
lesson('join','report','Join two tables',
'JOIN brings matching records together. ON says which fields must match. First find player 1 in both sources. Watch the matching name appear beside the score.',
[[P,'Player 1 is Nova. Which field in scores will refer to this ID?','r0'],[S,'Follow player_id 1. There are three matches. The first has 80 points.','c1'],
 ['SELECT players.alias, scores.points FROM players\nJOIN scores ON players.id = scores.player_id\nORDER BY scores.id;', 'Match players.id to scores.player_id. The score ID identifies the attempt. Neo has no matching score. Look for Neo in the next result.','r0'],
 ['SELECT p.alias, s.points FROM players p\nLEFT JOIN scores s ON p.id = s.player_id\nORDER BY p.id, s.id;', 'LEFT JOIN keeps Neo with NULL for points. The short names p and s stand for players and scores. Read players p as ‘call players p in this query’.','r6']],
"SELECT p.alias, s.points\nFROM players p\nJOIN scores s ON p.id = s.player_id\nWHERE s.points >= 70\nORDER BY s.points DESC;",
'Keep the names and scores. Show only plays on game 10 with at least 90 points, highest first.',
'Add an AND condition using s.game_id. Both tests must be true.',[['Pip',100],['Echo',90]]);
lesson('groups','report','Summarise records',
'COUNT(*) counts rows. COUNT(field) skips missing values. SUM adds values, AVG finds the mean and MIN and MAX find the smallest and largest. GROUP BY gives a result for each group.',
[[S,'Every attempt earns a score. The same game_id appears in several scores.','c2'],
 ['SELECT game_id,points FROM scores ORDER BY game_id, points;','Sorting brings matching values together. Each play is still a separate row. Each colour follows a game ID.','c0'],
 ['SELECT game_id,COUNT(*) AS plays, MAX(points) AS best FROM scores GROUP BY game_id ORDER BY game_id;','Grouping produces one summary row per game.','c2']],
'SELECT game_id, MAX(points) AS best\nFROM scores\nGROUP BY game_id\nORDER BY game_id;',
'Change the calculation to show total points for each game. Rename the result heading total.',
'Keep the grouping. Decide which function adds all scores in a group.',[[10,270],[20,110],[30,60]]);
const prices='CREATE VIEW price_list AS\nSELECT title, price FROM games;';
const readPrices='SELECT * FROM price_list ORDER BY price;';
lesson('views','report','Save a report as a view',
'A view saves the instructions for a query. It reads current data each time. AS introduces the SELECT to save. You can filter its results for different readers.',
[[G,'The games table also stores IDs. A customer only needs names and prices.','c0'],
 [prices+'\n'+readPrices,'Save price_list and read it by name. Drift costs £2. What will the view show if staff reduce that price?','r2'],
 ['UPDATE games SET price=1 WHERE id=20;\n'+readPrices,'On a trial copy, change Drift to £1. Read the same view again. It shows the new price without changing the saved SELECT.','r1']],
prices+'\n\nSELECT * FROM price_list\nORDER BY price;',
'This fresh copy starts with Drift at £2. Keep the view. Filter the final SELECT to show games under £2, cheapest first. Which game did the £2 limit exclude?',
'Put WHERE price < 2 in the final query before ORDER BY. Reset the example to return to the original prices.',
[['Glitch',0.75],['Orbit',1.5]]);
const replay='INSERT INTO scores VALUES (7,1,20,85);';
const popularity=`SELECT games.title AS Game, COUNT(*) AS Plays,
       COUNT(DISTINCT scores.player_id) AS Players
FROM games
JOIN scores ON games.id = scores.game_id
GROUP BY games.id, games.title`;
const saveReport='CREATE VIEW audience AS\n'+popularity+';';
const readReport='SELECT * FROM audience ORDER BY Players DESC, Game;';
const scoreNames=`FROM games
JOIN scores ON games.id = scores.game_id`;
const playCount=`SELECT games.title AS Game, COUNT(*) AS Plays
${scoreNames}
GROUP BY games.id, games.title`;
lesson('audience','report','Turn a question into a saved report',
'The manager has space to promote one game. They want the one played by the most different people. Build a report they can run again after more visits.',
[[S,'Each row is one play. Find the rows for game 20. Which field tells you who played?','c1'],
 [replay+'\nSELECT game_id, player_id FROM scores ORDER BY game_id, id;', 'Nova plays Drift again. Player 1 now appears twice for game 20. Does another play always mean another person?','c1'],
 ['SELECT games.title AS Game, scores.player_id\n'+scoreNames+'\nORDER BY games.id, scores.id;', 'JOIN matches each game ID to a title. AS gives it a heading the manager will recognise. How many plays belong to Drift?','c0'],
 [playCount+'\nORDER BY Game;', 'GROUP BY gathers the rows for each game. COUNT(*) counts all its plays. Orbit and Drift tie. Can this answer the manager’s question yet?','c1'],
 [popularity+'\nORDER BY Game;', 'COUNT(DISTINCT scores.player_id) counts each person once per game. Compare the two columns for Drift.','c2'],
 [popularity+'\nORDER BY Players DESC, Game;', 'Put the largest audience first. When games tie, sort by name. Which game would you recommend on this evidence?','r0'],
 [saveReport+'\n'+readReport,'CREATE VIEW saves the calculation as audience. Run the final SELECT whenever the manager needs the sorted report. What evidence supports your choice?','r0']],
replay+'\n'+saveReport+'\n'+readReport,
'Run the manager’s report. Then use the saved view to show games with at least two different players. Keep the most players first.',
'Filter Players in the last SELECT. Keep the headings, grouping and sort order.',
[['Orbit',3,3],['Drift',3,2]]);
lessons.at(-1).walk=[
 ['Choose the fields',null,'SELECT'],['Record another play',0,'INSERT INTO'],['Join the names',1,'JOIN','ON','AS'],
 ['Count plays',2,'GROUP BY','COUNT'],['Count people',3,'DISTINCT'],['Rank the games',4,'ORDER BY','DESC'],['Save and read the view',5,'CREATE VIEW','audience']
];
const votes=`SELECT game, COUNT(*) AS responses, COUNT(rating) AS rated,
       ROUND(AVG(rating),2) AS mean
FROM survey
GROUP BY game ORDER BY mean DESC;`;
lesson('ratings','report','How much can we trust an average?',
'Players can skip a rating. In this separate survey a missing answer is stored as NULL. AVG finds the mean of the recorded numbers. ROUND makes it easier to read.',
[['SELECT * FROM survey;','Drift has three responses. One person skipped the rating. What should we divide by?','c1'],
 ["SELECT COUNT(*) AS responses, COUNT(rating) AS rated\nFROM survey WHERE game='Drift';",'COUNT(*) includes all three rows. COUNT(rating) counts only the two recorded ratings. Their mean is (5 + 3) ÷ 2 = 4.','c1'],
 [`SELECT ROUND(AVG(rating), 2) AS mean, COUNT(rating) AS rated
FROM imported_ratings;`,'What if the import left empty text instead of NULL? Here the same two ratings and an empty string give three counted values. SQLite treats the empty text as zero in AVG, so the mean falls from 4 to 2.67.','c1'],
 [`SELECT AVG(NULLIF(rating, '')) AS mean,
       COUNT(NULLIF(rating, '')) AS rated
FROM imported_ratings;`,'NULLIF changes the empty text to NULL for this calculation. Check that only the two genuine ratings count.','c0'],
 [votes,'Drift’s mean is (5 + 3) ÷ 2 = 4. Orbit has 5 from just one rating. Ask how much confidence that deserves.','c2']],
votes,'Sort by the number of recorded ratings, most first. Keep all four columns. Which game has more evidence behind its average?',
'Change the field after ORDER BY to the heading for the number of ratings.',
[['Drift',3,2,4],['Orbit',1,1,5]]);
lessons.at(-1).setup=`CREATE TABLE survey(game TEXT, rating INTEGER);
INSERT INTO survey VALUES ('Drift',5),('Drift',NULL),('Drift',3),('Orbit',5);
CREATE TABLE imported_ratings(rating);
INSERT INTO imported_ratings VALUES (5),(3),('');`;
lessons.at(-1).walk=[
 ['Inspect the survey',null,'SELECT'],['Count replies',0,'COUNT'],['Try an empty string',1,'AVG','COUNT'],
 ['Treat blanks as missing',2,'NULLIF'],['Compare the games',0,'GROUP BY','ROUND']
];
lesson('update','test','Change one record',
'UPDATE changes stored values. SET chooses the new value. WHERE chooses the records. Try the condition in a SELECT first, especially before editing your project.',
[[P,'Echo has 5 credits. Which ID belongs to Echo?','r2'],
 ['UPDATE players SET credits=1; '+P,'On a disposable copy without WHERE, all four balances changed. We discard this copy.','c2'],["SELECT * FROM players WHERE id=3;",'The condition picks one player.','r0'],
 ['UPDATE players SET credits=1 WHERE id=3; '+P,'Only Echo’s balance changed.','r2']],
'UPDATE players SET credits = 1\nWHERE id = 3;\n'+P,'Set Pip’s balance to 10. Keep every other balance unchanged.',
'Use the id column to choose your player. The new amount belongs after SET.',[[1,'Nova',3],[2,'Pip',10],[3,'Echo',5],[4,'Neo',0]],P);
lesson('delete','test','Remove one record',
'DELETE removes records. Without a WHERE condition it targets every row. Check the matching rows first. A foreign key may prevent removal of a player who still has scores.',
[[S,'Here are six plays. Staff want to remove play 2 only.','c0'],
 ['DELETE FROM scores; SELECT COUNT(*) AS remaining FROM scores;','Without WHERE, all six plays disappeared. This was a disposable copy. Start again from the six original plays.','r0'],['SELECT * FROM scores WHERE id=2;','Check which score would be removed.','r0'],
 ['DELETE FROM scores WHERE id=2; '+S,'The row with id 2 is gone. Check the remaining IDs.','c0']],
'DELETE FROM scores WHERE id = 2;\n'+S,'Remove just the score with id 4. Check that all the other score IDs remain.',
'An id for a play is different from a player_id.',[[1],[2],[3],[5],[6]],'SELECT id FROM scores ORDER BY id');

// A staff question opens each experiment. Keep the principle available after stepping back.
const coaching={
 tables:['What does the cashier need to check a balance?','SELECT chooses the fields to show. The source record stays intact.','SELECT','FROM'],
 types:['Does a number on screen tell us how SQLite stored it?','A field’s declared type and the value stored in it can differ. Check the value and set rules where needed.','typeof'],
 links:['How can we find every game Nova has tried?','Follow a foreign key to its matching primary key. A repeated link can represent another real event.','player_id','game_id'],
 drop:['Can we take one prize off the list and still use the table tomorrow?','Use DELETE with a condition for chosen rows. DROP TABLE removes the structure and all its rows. Check the file and table name first.','DELETE FROM','WHERE','DROP TABLE'],
 create:['What must we decide before storing the first prize?','A table definition sets up fields and rules. Creating it does not add any records.','CREATE TABLE','PRIMARY KEY'],
 protect:['Can Nova choose a favourite game that does not exist?','A valid link needs a matching record. With checks enabled, SQLite rejects a missing reference.','REFERENCES','WHERE'],
 rules:['Is 20 allowed? What about 21?','Test the boundary and the value just beyond it. A correct rejection is a passing test.','BETWEEN','CHECK'],
 insert:['What balance should a new player get?','Leaving a field out uses its default if it has one. Supplying a value overrides the default.','INSERT INTO','VALUES'],
 clean:['Why does Orbit appear more than once?','Decide what one row represents before removing copies. TRIM and DISTINCT change the result here. They leave raw_games intact.','TRIM','DISTINCT'],
 import:['Can two identical scores both be genuine?','Compare identifiers, move the records other tables depend on first, then check counts and trace a sample back to the source.','DISTINCT','REFERENCES','JOIN'],
 filter:['Which players with names beginning with N have credits left?','Each condition changes who qualifies. Compare the rows before and after applying it. Sorting changes their order.','LIKE','AND','OR','NOT','ORDER BY'],
 join:['Whose name belongs beside each score?','Match keys to bring related facts together. A plain JOIN only returns matches. A LEFT JOIN can also keep unmatched rows from the first table.','JOIN','ON'],
 groups:['How many plays did each machine record?','Sorting rearranges rows. Grouping lets you calculate one result per group. Check what each group represents.','COUNT','MAX','GROUP BY'],
 views:['Will a price list update when the price changes?','A view stores a query. The next result reflects changes to the source data. Filtering a view leaves its definition intact.','CREATE VIEW','UPDATE','FROM price_list'],
 audience:['Which game reached the most people?','Choose the measure that answers the question. Count unique IDs for people and rows for attempts. Explain who the report is for and what the figures support.','COUNT','DISTINCT','GROUP BY','CREATE VIEW'],
 ratings:['What if someone skips a question?','Count valid responses alongside an average. An empty string is a value. Check imported blanks and convert missing ratings to NULL before averaging.','COUNT','AVG','GROUP BY'],
 update:['Echo spent four credits. How can we change just that balance?','Preview the rows with SELECT. Use the same condition for UPDATE and check the result. Without WHERE every row is targeted.','WHERE','UPDATE','SET'],
 delete:['Staff logged the wrong play. How do they remove only that entry?','Check the play ID before deleting. Removing a single event should leave unrelated records intact.','WHERE','DELETE']
};

// These short observations accumulate during the demo. They can be read independently of the prompts.
const findings={
 tables:['Four rows describe four players.','The credits column holds one balance for each player.','Selecting alias alone hides the balances in this result.'],
 types:['The title column holds words.','The price column can hold fractions of a pound.','The type check returns text for all three titles.'],
 links:['Nova’s player ID is 1.','Three plays carry player_id 1.','Filtering on 1 finds games 10, 20 and 30.','The game records give their names — Orbit, Drift and Glitch.'],
 create:['The games table has three fields. Its key is id.','CREATE TABLE defines two fields for prizes.','A new table has headings and zero records.','INSERT adds a record. The first prize is a badge.'],
 drop:['The trial starts with a badge and a sticker.','DELETE with id = 1 removes just the badge.','The table still exists and can accept new rows.','DROP TABLE removes the table and the remaining sticker. The other four tables are still there.'],
 protect:['Nova exists as player 1.','The games have IDs 10, 20 and 30.','Game 99 has no record to link to.'],
 rules:['Balances must be whole numbers from 0 to 20.','20 meets the upper limit. The test returns 1 for true.','21 exceeds the limit. The test returns 0 for false.'],
 insert:['The original table has four players.','Leaving out credits gives Ray the default of 0.','Supplying 2 on a fresh copy gives Ray 2 credits.'],
 clean:['One copy of Orbit contains extra spaces.','TRIM removes the spaces but keeps four rows.','DISTINCT returns two different titles. The source still has four rows.'],
 import:['The four source rows include two copies of play 43.', 'TRIM cleans the name and keeps all four rows.', 'Two distinct ID and name pairs remain.', 'INSERT uses the SELECT result to fill players.', 'Ignoring play_id loses one genuine 60.', 'IDs 41 and 43 distinguish two attempts.', 'Three plays link to two players.', 'The final check shows both of Jet’s attempts.'],
 filter:['The starting table has four players.','N% matches Nova and Neo.','AND keeps just Nova because Neo has no credits.','OR keeps all four. Each meets at least one test.','NOT LIKE removes both N names. DESC puts Pip above Echo.'],
 join:['Player 1 is Nova. Neo is player 4.','Three scores have player_id 1. None have player_id 4.','JOIN matches Nova three times. Neo has no match.','LEFT JOIN keeps Neo with NULL in the points column.'],
 groups:['Six attempts have three different game IDs.','Sorting puts the three plays of game 10 together.','Grouping gives one row for game 10 with three plays and a best score of 100.'],
 views:['Drift starts at £2.','The saved price list reads game titles and prices.','Changing Drift to £1 updates the next result from the same view.'],
 audience:['A score records a play.', 'A repeat visit adds a play.', 'Joining titles keeps all seven plays.', 'Orbit and Drift have three plays each.', 'Orbit reached three people and Drift reached two.', 'Orbit comes first for this sample.', 'The manager can run the saved query again.'],
 ratings:['One of the three Drift responses has no rating.', 'COUNT(rating) skips NULL.', 'An empty string counts and lowers the mean to 2.67.', 'Converting the blank to NULL gives a mean of 4 from two ratings.', 'Orbit’s higher mean rests on just one rating.'],
 update:['Echo has 5 credits and ID 3.','Without WHERE, all four balances changed.','On a fresh copy, filtering by ID 3 picks Echo alone.','The targeted update leaves the other three balances intact.'],
 delete:['Each of the six plays has a different ID.','Without WHERE, all six rows disappeared.','On a fresh copy, ID 2 selects just Pip’s 40 points.','Removing play 2 leaves the other five plays.']
};
