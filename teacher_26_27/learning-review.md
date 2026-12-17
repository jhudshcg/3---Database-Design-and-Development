# Where a first-time database student may need another step

**Staff review · H/618/3678 · 2026–27**

I followed the student route from the [brief](../26_27/index.html) and [client datasheet](../26_27/client-datasheet.html) through the [project guide](../26_27/assignment.html), design and build workshops, ERD editor, all 14 SQL lessons and the [write-up](../26_27/write-up.docx). I compared the tasks with the [unit specification](../unit_spec.md) and the previous year's brief, guide and templates. These are likely difficulties inferred from the materials. A classroom trial would show where students actually hesitate.

## Follow-up

The notes below record the earlier review. The [current teaching guide](teacher-guide.md#using-the-practice-examples) describes the revised design and build workshops, 18 lab lessons and the import, report and feedback examples. Check the VS Code workflow on a college machine and observe where learners pause during the first class.

## Original review

[Wouldn’t one big table be simpler?](../26_27/design.html#copies) now starts with a card tap, a change to the account balance and a score sent by the machine. The three plays demonstrate repeated values, extra updates, conflicting prices and losing an account balance when deleting a score. The leaderboard now appears with report design.

**Quick check for understanding.** Ask a learner to point to one fact that should change once, one value that needs to repeat and one record that should survive a price change. Ask why. This can be done aloud.

## Three priorities for the next revision

### 1. How does a row from a file get into a different table?

[Build and import](../26_27/assignment.html#build) · [Cleaning lab](../26_27/practice.html#clean) · AC 2.2 and 3.1

The practice file contains a single column of titles. The client files contain several kinds of fact in the same row. “Move clean values to the final tables” leaves the hardest part to a first-time user. Applying DISTINCT to whole rows and removing a repeated name are both tempting shortcuts.

**Next example.** Give the arcade four rows of player IDs, aliases, play IDs and points. Include a repeat player with a different score and one accidental copy of a play. Before running SQL, ask which records must survive. Show the file, the imported rows, then two destination tables. Trace one original row into both tables. Explain why the player must exist before the score can link to them. Compare counts and check a particular play after import.

**Check.** Can the learner explain why the number of player records can fall while both of a player’s genuine scores remain? Use their existing import check in 2.2.

### 2. Which question does this calculation answer?

[Reporting](../26_27/assignment.html#report) · [Join](../26_27/practice.html#join) · [Grouping](../26_27/practice.html#groups) · [Views](../26_27/practice.html#views) · AC 3.1

The lab teaches these operations separately. The first time learners must combine them, label results for a reader and justify a decision is largely in their own project. The view demo shows an updated SELECT, while the challenge introduces CREATE VIEW. A learner may miss what has been saved.

**Next example.** Ask which arcade machine attracts the most people. Add a second attempt by the same player. Count plays and different people by hand. Trace one matching pair before introducing short table names, then group the results. Save the query as a view, add another play and reopen the view. Ask what changed and whether the recommendation should change.

**Check missing values before averaging.** In a separate arcade survey, try 5, 3, NULL and an empty text string. SQLite returned 4 rows, 3 non-NULL values and a mean of 2.67 rounded. With the empty response treated as missing, the two valid scores average 4. Ask which responses should count and why. Then compare a high rating from one person with a slightly lower rating from many. The client CSV may import blanks differently, so inspect a real imported value first.

### 3. What will still be there when I reopen the database?

[First build](../26_27/build.html#players) · [VS Code](../26_27/build.html#vscode) · [Forms and links](../26_27/assignment.html#build) · AC 1.2, 2.1–2.3

The browser deliberately resets. VS Code keeps changes. Beginners also have to distinguish the database file, saved SQL and the current results. The jump to a full table definition, nested checks and a schema query adds several new ideas together.

**Next example.** Create one practice table with two fields, inspect its empty structure, add one row, then close and reopen. Ask which file holds the row and which holds the instructions. Add one validation rule on a fresh practice copy and predict an accepted and a rejected input. Explain why a check for a positive price alone can still accept text in the supplied SQLite example.

**Then demonstrate one complete staff task.** On a college machine, show the editor’s entry controls, find the saved row, edit it and verify it. Show how deleting a spare record differs from changing a relationship rule. Use a disposable copy to edit and remove a link, then check which inputs the database accepts. Confirm actual form customisation options with the internal verifier as flagged in the [teacher guide](teacher-guide.md).

## Other places to add a short explanation

| Where | Likely question | Small teaching step |
| --- | --- | --- |
| [Start](../26_27/assignment.html#start) and [first lab](../26_27/practice.html#tables) · 1.1–1.2 | Why am I changing a query? | Ask which two details staff need to check a balance. Compare a full row with selected columns, then show that the original table stays intact. Explain what the star means before asking students to replace it. |
| [Data collection](../26_27/assignment.html#start) · 1.3 | How do I choose between these methods? | Compare a play count with a short interview about why someone stopped playing. Ask who each method misses, how much time it takes and what information is necessary. |
| [Types](../26_27/design.html#types) and [dictionary](../26_27/design.html#rules) · 2.1 | Why does the type matter? Where did the rule come from? | Store 007 as a number and as a code. Show why a value can have the right type but be out of range. Trace one manager request through a dictionary row, a form and a test. Explain the difference between a missing value and a default. |
| [Diagram](../26_27/design.html#example) and [editor](../26_27/erd.html) · 2.1 | How do I decide which end says “many”? | Place a new player with no scores, then give them two attempts. Read the link in each direction before labelling it. Explain why a field label such as “Player ID” becomes player_id in the editor. |
| [Filters](../26_27/practice.html#filter) and [protection](../26_27/practice.html#protect) · 2.2, 3.1 | Which part of this SQL made the result change? | Introduce one condition at a time. Predict a row that disappears. Compare AND with OR on the same data. Start a missing-link example with an actual attempted insert before introducing EXISTS. |
| [Testing](../26_27/assignment.html#test) and [review](../26_27/assignment.html#review) · 2.3, 4.1 | What do I do with a tester’s comment? | Show an arcade tester struggling to find a record. Link the observation to one change, the repeated task and a judgement about usability. Refer to the existing log entry in the review. |
| [Hand-in](../26_27/assignment.html#finish) and [extensions](../26_27/assignment.html#extend) | How do I know my copy works independently? | Reopen the submission copy, check the active file and run one saved report. Keep extras optional. The current checklist and advice to work on a copy are useful. |

## Keep the workload manageable

Keep the compact client brief and existing assessment files. Use the short practice examples for discussion or self-checks, with answers revealed after a prediction. Keep the event schema, queries, test choices and recommendation for the student. Reuse the resulting project evidence in the current write-up. No extra worksheets or assessed practice submissions are needed.
