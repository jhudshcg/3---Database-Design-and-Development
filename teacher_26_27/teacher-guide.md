# Hampshire Digital Collective · Teacher guide

**Database Design and Development · H/618/3678 · Level 2 · 6 credits · 48 guided learning hours**

Keep this folder for staff. It includes the check figures for the client data. Give students the contents of [26_27](../26_27/) or the student ZIP. The [unit specification](../unit_spec.md) contains the full wording from pages 103–105. The [unit plan](../db_unit_plan.md) records the design decisions.

## Before the first session

1. Extract the student ZIP to a normal folder and open [index.html](../26_27/index.html) in Chrome or Edge. Keep the folder structure intact. A preview inside a ZIP or learning platform can block scripts. The brief, lab, data and template run locally. External references and installing the extension require internet access.
2. The optional control diagrams in the guides use SQLite3 Editor 1.0.214. On a college PC, open a copy of [arcade.db](../26_27/guide/arcade.db) in [SQLite3 Editor by yy0931](https://marketplace.visualstudio.com/items?itemName=yy0931.vscode-sqlite3-editor). Try the insert, edit and delete controls with a spare record. Check CSV import, foreign key enforcement and Query Editor. The instructions follow the installed extension’s 1.0.214 readme. Check the labels on managed machines.
3. Open the [lab](../26_27/practice.html#tables), play the demonstration and run the example. Use the buttons to step through it when projecting. Each run and each lesson starts afresh. Browser checkboxes are local reminders and may disappear when machines or profiles change.
4. Ask each learner to save their own [write-up](../26_27/write-up.docx), original CSV files and project folder. Keep backup copies before imports, structural changes and destructive tests. Use fictional data throughout.

**Forms and verification.** The agreed route uses the editor for data entry. AC 2.1 includes form designs, AC 2.2 includes forms and customisation, and AC 2.3 includes instructions and navigation. Check the proposed evidence with the internal verifier early. A screenshot of the grid alone does not show form design or customisation. Ask for labelled designs, working entry controls, navigation, testing and any demonstrable student changes. Record what the student could configure. Do not claim bespoke form development from a sketch or an automatic interface. Agree any additional practical evidence needed before delivery.

## First database lessons

See the [review of learning steps](learning-review.md) for teaching prompts and suggested changes to the guide.

Use the arcade practice within weeks 1–3. Students only need to submit their own events work.

Begin at [Project guide · Start here](../26_27/assignment.html#start). Use [DB concepts 01–02](../26_27/design.html#basics) to find Pip’s balance and practise with a test account. Ask students to point to a record, a field and a cell. Reuse the independent starter notes and data.db where available. Students who were catching up can use the browser activity first. Return to [the opening questions](../26_27/assignment.html#first-notes). These are practice activities for the unit.

1. When starting design, use [data types](../26_27/design.html#types) and [Nova’s tap card](../26_27/design.html#copies). In this fictional arcade, one credit costs 25p. Drift charges eight credits (£2). Nova’s balance changes from 11 to 3 and the machine sends player 1, game 20 and 70 points. Ask why a card can identify an account even when someone else borrows it. The simulation illustrates the card reader. The practice database models the resulting records. Students do not need to implement payments or card hardware.

   Use the same three plays throughout. Before saving Nova’s result, ask which values are already there. Count Drift’s price cells, change one and ask which price to quote. Pip asks staff to clear their race history but keep their account and credits. Ask what else staff will lose if they delete Pip’s only race row. In the [three linked tables](../26_27/design.html#split-players), trace Pip’s IDs, change Drift’s price and clear Pip’s race history. Ask where the eight credits are now. Leave the [leaderboard](../26_27/design.html#board) for the discussion of report layouts.
2. Read [the game shop request](../26_27/design.html#decisions) aloud. Ask pairs to name each type of thing and decide what needs a new row on Friday. Choose **Reveal entities**, then ask where the price paid belongs before comparing fields. Use [the two customers called Sam](../26_27/design.html#keys) to predict which sales belong to each. Contrast a repeated customer ID in Sales with a duplicate sale ID. Try a missing customer with SQLite. Ask pairs to sketch the links before choosing **Show the ERD**. Trace the two sales, then repeat with the repair shop. Which IDs stay the same on a return visit? Move on to the arcade. Ask pairs to finish “One row represents …” and sketch a repeat play. Can they distinguish two plays by the same player on the same game?
3. [Trace score 3](../26_27/design.html#example) before revealing the matches. Ask for the two IDs, their targets and the result in words. Use [the example editor](../26_27/erd.html?example) to demonstrate a field edit, then switch to [the project editor](../26_27/erd.html) or Visio. The browser tool supports single-field primary keys and required foreign keys. Use Visio for optional links or compound keys.
4. Before moving on, ask each student to reopen their saved JSON or Visio file and check the ERD image is readable in Word. Local drafts depend on the browser profile. Review one field from their dictionary against a matching form input, validation rule and boundary test.
5. [Build from an empty database](../26_27/build.html). Browser runs recreate the preceding steps with their original values. Ask students to predict 21 credits and player 99, then fix each error. In VS Code, use a fresh arcade-trial.db for the [small practice script](../26_27/guide/arcade-trial.sql). It should return Nova, Drift, 70. The larger arcade.db is already populated for the other lab exercises.

## Practise with SQL in VS Code

Use the [opening exercise](../26_27/assignment.html#arcade-practice) to check the extension and the file. Pick one relevant exercise at a time. Let students predict the result, run a statement, change one thing and explain the result before opening the check. The sections are optional. There is no extra evidence to collect.

- **Practise on a copy.** Keep the supplied arcade.db untouched. The working copy arcade-practice.db has four players, three games, six plays in scores and four raw titles. The design story shows the first three plays. The browser resets each run. The file keeps edits. Start with a fresh copy for repeat trials.
- **Model the difference between a row and a table.** Open [Create a table](../26_27/practice.html#create), then [Remove a row or a whole table?](../26_27/practice.html#drop). The latter starts with two trial prizes. In the [VS Code exercise](../26_27/build.html#sql-create) students create and remove only their own practice_prizes table. If CREATE fails, stop and use a fresh copy.
- **Keep examples separate.** Build arcade-trial.db from empty. Use import-trial.db for the CSV exercise. The survey is supplied within the ratings lesson. Use events.db for the assessed solution.

## Using the practice examples

Use the lab’s **Next step** and **Back** buttons to pause on a decision. Invite a prediction before moving on. The results of earlier steps stay in the notes even when you step back. **Play demo** is optional. The final summary connects the example to other databases. Students can revisit a single lesson without completing the whole lab.

- **Design.** Compare 007 stored two ways. Give Echo zero, one and two attempts before labelling the relationship. The SQL table named scores represents the earlier Plays table. Ask what a single row means. Use the phone repair exercise for a fresh sketch before revealing the suggested design.
- **Validation.** In the [first build](../26_27/build.html#first-steps), try −5 before and after adding a range check. Then compare the boundary with the [trial form](../26_27/design.html#rules) and the [completed test log](../26_27/assignment.html#log-example). The trial form checks each entry separately and stores nothing. Compare the [planned rows](../26_27/design.html#predictions) with the completed log for the earlier form. Students fill in Description, Data and Expected results before building. They add Actual results and Action taken as they test. Keep the first outcome and show what happened on retest.
- **Links.** Ask students to [change and remove a reference](../26_27/build.html#change-link) in the browser. Check the destination as well as the number of links. For project evidence use a copy and record the change and retest.
- **Import.** The [four-row practice file](../26_27/guide/arcade-plays.csv) is a separate exercise. Start an empty import-trial.db. Run the first two statements of the [practice SQL](../26_27/guide/import-practice.sql), import the CSV into raw_plays, then run the remaining statements in order. Expect two players and three plays. Both 60s must survive. If students get two plays, ask which ID was left out. The [browser lesson](../26_27/practice.html#import) starts with the same four rows already loaded.
- **Reports.** Read the [same view](../26_27/practice.html#views) before and after the price change. In the [audience report](../26_27/practice.html#audience), Orbit and Drift tie on plays after a repeat visit. Orbit reaches more people. In the [survey](../26_27/practice.html#ratings), compare NULL with an empty string. The same two valid ratings give means of 4 and 2.67 respectively. Ask how the number of ratings affects confidence.
- **Feedback.** Use the [price list task](../26_27/assignment.html#test) to distinguish an observation, an amendment, a retest and a judgement. Reuse the evidence in the review.

These activities are practice. The existing client submission and marking criteria are unchanged.

## Delivery and catch-up

The hours below are an indicative split of 48 GLH. Adjust to the timetable. Allow week 7 for catch-up if available. Keep optional features until the core submission works.

| Week | Hours | Teach and practise | Individual milestone |
| --- | --- | --- | --- |
| 1 | 7 | Show a single arcade record. Ask what would change after a play. Try tables, types and keys. Compare a survey, observation and existing records. | Save first responses for 1.1–1.3 and inspect both client files. |
| 2 | 8 | Follow a key through the arcade. Model a field definition and sketch one unrelated input screen. Predict a boundary test before running it. | Review ERD, dictionary, form and report sketches and planned tests before building. |
| 3 | 11 | Build a trial table. Investigate a broken link. Demonstrate a small CSV import, a deliberately rejected value and a correction. | Reopen a populated .db. Check the schema file, form evidence and cleaning notes. |
| 4 | 9 | Trace a join by hand. Compare individual rows with grouped results. Ask who reads each report. | Run three views and save outputs, SQL and an evidence-based recommendation. |
| 5 | 7 | Compare expected and actual results. Let another user try the forms and a report. Check improvements on a copy. | Record genuine feedback, changes and retests. Update final files. |
| 6 | 6 | Review requirements, reliability and usability. Open a submission copy from a different folder. | Complete 4.1 and submit the database, SQL and write-up. |

**Returning after absence.** Start from the last artefact the student can open and explain. Choose the corresponding [guide section](../26_27/assignment.html). A single lab lesson can be replayed independently. Check the next artefact before moving on. Arrange a tutor or support colleague as tester if a peer is unavailable.

**Support.** Ask the learner to predict one result, point to a field or trace a single booking before giving syntax help. Use the arcade for modelling. Let students choose their own client structure. Use short labelled evidence and cross-references. If another agreed evidence format is used, record the file name and timestamp against its criterion.

## Evidence map for assessment and verification

Read alongside the [full criteria and indicative content](../unit_spec.md). Template locations refer to headings as pagination changes. Confirm the work is individual and that saved evidence opens. Blank rows in the template are space to write, not quotas.

| AC | Activity and indicative content | Locate and check |
| --- | --- | --- |
| 1.1 | [Start](../26_27/assignment.html#start) · describe uses, organisation, updating, calculations and retrieval in context. | Write-up 1.1 asks for three uses and at least five features. These counts are prompts for this assignment. Gateway sets no minimum number. Look for descriptions of how each feature helps the user. |
| 1.2 | [Arcade](../26_27/practice.html#tables) · tables, records, fields, validation, indexes, relationships, forms, sorting, queries and reports. | Write-up 1.2 plus linked examples in 2.2 and 3.1. Look for descriptions in the learner’s words. |
| 1.3 | [Start](../26_27/assignment.html#start) · collection methods and sources, qualitative and quantitative examples, confidentiality, cost and legal constraints. | Write-up 1.3. Separate the method of gathering information from the file format. |
| 2.1 | [Design](../26_27/assignment.html#design) · plan related data, validation, types, formats, sizes, defaults and keys as relevant to SQLite. | Write-up 2.1 ERD, dictionary, rationale, input and output sketches plus planned inputs and expected results in 2.3. |
| 2.2 | [Build](../26_27/assignment.html#build) · realistic external data, at least three linked tables, validation, forms, queries and reports. Explore one-to-many and many-to-many links and relationship changes on a copy. | Populated .db, structure.sql, queries.sql and write-up 2.2. Check working relationships, cleaning and import, annotated form actions, customisation and navigation evidence. See the forms note above. |
| 2.3 | [Test](../26_27/assignment.html#test) · purpose, functionality, usability, instructions, user feedback and amendments. | Write-up 2.3. Check actual data, predicted and observed outcomes, independent use, feedback and retest evidence. Successful rejection of bad data can be a pass. |
| 3.1 | [Report](../26_27/assignment.html#report) · sorting, filtering, linked criteria, calculations, cleaning, patterns and presentation. Practise logical operators, wildcards and different aggregates in the lab. | Three stored views, queries.sql and write-up 3.1. Inspect output for each reader and evidence behind the recommendation. An exported chart is optional. |
| 4.1 | [Review](../26_27/assignment.html#review) · requirements, user experience, reliability, fitness for purpose, strengths, limitations and improvements. | Write-up 4.1. Look for judgements linked to tests or reports and justified improvements. |

## Data checks · teacher only

[Programme](../26_27/data/programme.csv) contains 12 completed sessions. The [booking log](../26_27/data/booking-log.csv) contains 225 raw rows. With headings counted as line 1, trim the email on line 6 and name on line 26. Line 226 repeats line 19. The rating of 8 on line 135 is outside the scale. Retain that booking and treat the rating as missing. Blank comments and ratings are allowed.

The client rules give **58 distinct members, 224 bookings, 180 attendances and 130 ratings**. There are only 57 distinct names. Check that namesakes stay separate, as do the two dates for each repeated event title. Compare the clean data before students add or change test records. Other sensible designs can produce the same answers.

| Session | Booked | Attended | Ratings | Mean out of 5 |
| --- | ---: | ---: | ---: | ---: |
| H301 · Pixel Pets | 16 | 13 | 10 | 4.00 |
| H302 · Beat Lab | 19 | 11 | 7 | 4.14 |
| H303 · One Button Jam | 16 | 14 | 12 | 4.08 |
| H304 · Rocket Rumble | 26 | 12 | 9 | 3.22 |
| H305 · Make a Zine | 15 | 13 | 2 | 5.00 |
| H306 · Beat Lab | 18 | 17 | 15 | 4.13 |
| H307 · Pixel Pets | 18 | 16 | 14 | 4.64 |
| H308 · Loop Heroics | 22 | 20 | 18 | 3.94 |
| H309 · Speedrun Saturday | 20 | 16 | 11 | 3.82 |
| H310 · Pocket Worlds | 24 | 22 | 19 | 4.47 |
| H311 · Vector Studio | 11 | 8 | 0 | No rating |
| H312 · Co-op Challenge | 19 | 18 | 13 | 4.31 |

- Check a register against the booking count, including absentees. It should display the event name and date and sort names alphabetically.
- Expect 12 attendance rows in descending order of attendance. Expect 11 rated events, ordered by mean rating. Empty text treated as zero can distort the average.
- Listen for a distinction between demand, attendance and satisfaction. A strong recommendation may favour different events. Ask how many people contributed to a result.
- Test a changed record on a copy and reopen the view. A saved view should reflect the change. Avoid running an entire submitted script blindly, especially when it contains demonstration updates or deletes.

## Editing and packaging the resources

Edit the lesson HTML directly in `26_27`. Shared styles are in `guide/css/common.css` and `components.css`. Page styles, the arcade animation and print rules have separate files in the same folder. Keep the existing IDs for links and the `data-chapter` attribute on main sections. Nested hints open independently.

For changes to the shared navigation or display controls, edit [navigation.html](navigation.html) here. The packaging script copies it into each page and marks the current page. Students can still open the extracted files offline.

From the Databases folder, use Python 3 to check the links and navigation without changing files.

```sh
python3 teacher_26_27/package.py --check
```

To refresh the navigation and replace the student ZIP, run the same command without `--check`. The ZIP includes the contents of `26_27`, so keep staff materials outside that folder.

## Technical references

The [SQLite3 Editor documentation](https://github.com/yy0931/sqlite3-editor#readme) covers the file, form, schema and query controls. See [SQLite types](https://sqlite.org/datatype3.html) and [foreign keys](https://sqlite.org/foreignkeys.html) for SQLite behaviour. The student package includes sql.js 1.13.0 with its [MIT licence](../26_27/guide/sql-js-LICENSE.txt). No server, package installation or website project is needed for the lab.
