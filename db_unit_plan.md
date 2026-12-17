# Database Design and Development • 2026–27 unit plan

**Agreed direction · Hampshire Digital Collective events database**  
Gateway Level 2 Diploma in Digital and IT Skills · H/618/3678 · 6 credits · 48 guided learning hours

Use [unit_spec.md](unit_spec.md) for the full assessment criteria and indicative content on pages 103–105 of the specification. Follow the [course guidance](../AGENTS.md) when developing the new resources in `26_27/`.

## Purpose and scope

Last year, students produced good work. Learning database concepts for the first time while documenting everything took longer than expected, even after website integration was dropped. This left too much to finish at the end of the year.

Keep the Level 2 challenge in the decisions students make, the database they build and the findings they explain. Reduce repeated documentation and technical setup. Each student will independently design, build, populate, test and review a relational database and present findings to a client.

- **Timing.** Plan six weeks of core learning and project work. Keep a seventh week available for consolidation, catch-up and completion. Collect evidence at each milestone so the final week stays available.
- **Client.** Hampshire Digital Collective is a fictional organisation running events for young people across Hampshire, including game jams, digital art workshops and esports tournaments. Staff need to manage bookings, record attendance and use feedback to plan future events. Give students clear, testable needs and leave the database design to them.
- **Assessed project.** Use SQLite, preferably through the SQLite3 Editor extension in the familiar VS Code environment. No website integration, previous web project or additional programming language is required.
- **Practice.** Use embedded SQLite in a browser guide for short demonstrations and guided experiments with tables, fields, data types, keys, validation, queries and CRUD (create, read, update and delete).

## Approved level of detail and clarity

Use the revised [HTML brief](26_27/index.html) and its two-page print version as the benchmark. The approved client page is about 180 words and the whole brief about 400, including all eight criteria. These are guides to density, not word limits.

- Lead with the task in everyday language. Give the client’s problem and purpose in two short paragraphs.
- Leave space around headings. Use one action per bullet, one short question per report and a single line for optional extras.
- Keep the task, hand-in and full pass criteria easy to find. Link to the exact section for detailed rules, examples or help. Avoid repeating long instructions.
- Apply the same spacing and language to each guide section. Show one manageable step at a time and make it obvious what to save and where to go next.
- Group related information as in [the first database activity](26_27/design.html#basics). Keep the definitions together and put the scenario alongside its graphic. Place the shared instruction directly above the table. Stack these groups in reading order on narrow screens.
- Give students one question at a time. Show feedback for the current task only. Let them read the explanation before choosing to try the next question. A wrong selection should identify what they picked and guide them back to the task.
- Keep the important conclusions from each demonstration visible as the student moves on or goes back. Give each new step a clear action and a forward arrow. Keep answers hidden when students need to make their own prediction first.
- When a guide first explains a key term, use slightly larger bold type with a subtle colour highlight. Reserve that styling for the introduction so students can find the definition again.

## Teaching and resources

The [two-page assignment brief](<26_27/Digital Collective - Database assignment brief.docx>) opens with the task of replacing separate spreadsheets with one events database. Keep the client’s request and three report questions on page one, with instructions, hand-in and pass criteria on page two. The [client datasheet](26_27/client-datasheet.html) is a companion page for the HTML guide. Keep detailed rules, report audiences, sorting and extension prompts there. Use the same task names and sequence across the brief, guide and write-up.

**Essential requirements** must allow students to evidence all eight criteria. Keep desirable features to a short optional summary in the brief. Put further considerations, extension challenges and the progress checklist in the assignment guide. Future ambitions can inform a student's review without having to be built.

Give students scope to explore member preferences, venues, regions, accessibility and event types. Ask what problem an extension solves and how students would check it works. Avoid prescribing a set of tables or rewarding complexity for its own sake.

Start practical work early. Organise the interactive guide into pages or collapsible sections, each focused on one learning objective. Use clear UK English, diagrams and short animations where they help explain what happens to the data. Give students a clear place to resume after an absence, a way to check their progress and a reminder of any evidence to save.

Use worked examples in a separate practice context. Students should have to apply what they learn when choosing their own tables, relationships, validation rules, queries and tests.

Show what happens in the example and why, then summarise the principle in terms students can apply to any database. In the [normalisation example](26_27/design.html#copies), missing one copy of Drift’s price leaves staff quoting different prices. The wider risk is that any fact stored in several places can become inconsistent if an update misses a copy. Ask students where that risk might arise in their own design.

## Evidence and assessment

Use a concise **template as questions** for knowledge, design decisions, interpretation and reflection. Keep meaningful writing to build confidence for Level 3. Let the working database and SQL files demonstrate practical skills. Use selected annotated screenshots where they show a process or outcome that the files alone cannot show. Reuse evidence across criteria where appropriate.

The [teacher guide and assessment map](teacher_26_27/teacher-guide.md) connects each criterion with the learning activity, submission location and indicative content. The summary below records the agreed balance of evidence.

| AC | What students demonstrate | Where to look for evidence |
| --- | --- | --- |
| 1.1 | Describe database uses and features in context. | Short written explanations with examples. |
| 1.2 | Describe tools and techniques, including how data is structured, linked, validated, indexed, sorted, queried, entered and reported. | Written explanations referring to practical examples. |
| 1.3 | Identify collection methods for a range of sources. Consider primary and secondary sources, qualitative and quantitative data, confidentiality, legal issues and costs. | Focused responses connecting methods to sources and constraints. |
| 2.1 | Design the database before building it. Explain choices about fields, types, sizes, formats, defaults, keys and validation as relevant to SQLite. | Entity relationship diagram (ERD), data dictionary, simple input form and report designs, design rationale and test plan with test data. |
| 2.2 | Build linked tables, implement validation, import and clean realistic external data, and demonstrate data entry and queries. | Populated SQLite database, schema and query files, selected evidence of import, cleaning and form use. |
| 2.3 | Test functionality, fitness for purpose and usability. Obtain feedback from others, act on findings and retest changes. | Complete the design-stage test plan with expected and actual results, feedback, actions and retest outcomes. |
| 3.1 | Use linked queries, filtering, sorting and calculations to find patterns and present relevant findings for the audience and purpose. | Saved SQL views, screenshots of queries and outputs, client reports and brief interpretations. |
| 4.1 | Review each client requirement using evidence. Consider usability, reliability, fitness for purpose, constraints, strengths and improvements. | Requirements review and justified suggestions for improvement. |

### Forms and reports

The indicative content for AC 2.2 states that the database **must use a realistic data set and include at least three tables, queries, data entry-forms, and reports**. Keep this explicit in the brief. Check the full indicative content when planning coverage, especially the items introduced by “to include”. Distinguish those from illustrative examples.

**Forms.** Students will sketch simple input forms during design. Use the SQLite3 Editor graphical interface to add, view, navigate, edit and delete records and show how validation handles invalid entries. Annotated screenshots in the test log can also evidence form use.

**Point to verify.** The indicative content also refers to customising forms. A sketch shows design and the editor shows use. Check what students can customise and evidence in the chosen extension before finalising the brief. This is our working interpretation, pending verification.

**Reports.** Students will create reusable SQL `VIEW` queries and capture the SQL and its output. Each report should have a clear user and purpose, relevant fields, meaningful headings, suitable sorting and a short explanation of what the results tell the client. Exporting one report to Excel for a chart remains an option if it helps the audience.

## 2026–27 resources

Start at the [HTML brief](26_27/index.html). It links to the [project guide](26_27/assignment.html), [client datasheet and CSVs](26_27/client-datasheet.html#files), [SQLite lab](26_27/practice.html) and [Word template](26_27/write-up.docx). The lab uses Neon Arcade so students still make their own client design decisions. The HTML brief keeps the approved Word and PDF files available as print alternatives.

Keep DB concepts and Build guide visible in the shared navigation. Keep [DB concepts](26_27/design.html) to eight main sections where possible, nine at most. Use 01–02 for first steps with records and a single table, 03–04 for types and repeated facts, then 05–08 for design. Reuse earlier starter notes and data.db. Provide a browser activity for anyone catching up. Return to the Project guide for the corresponding client work. Keep the core task manageable with three or four linked tables, a data import and report views. Leave extensions optional. Students can use Visio or [the offline ERD editor](26_27/erd.html). Save an editable drawing and put a readable image in the existing write-up. [Build practice](26_27/build.html) maps the same arcade design to SQLite before students implement their own solution. Keep this practice inside the existing timetable with no extra assessed submission.

Use short **Practise with SQL** sections alongside relevant design, build, reporting and testing steps. Link the browser lesson to a [VS Code exercise](26_27/assignment.html#arcade-practice) using a working copy of arcade.db. Ask for a prediction, one change and an explanation before revealing a check. Point out that the six-play practice log extends the three-play example. Keep the original file untouched. Teach CREATE TABLE, DELETE and DROP TABLE using disposable prizes. Keep the empty build trial, CSV import and browser survey separate from that copy and the assessed events database.

Keep editor instructions available on demand at the step that needs them. For complex tasks, show one change at a time and keep the earlier result visible for comparison. Let students predict and check what each change does before applying the idea to their own data. Use the existing write-up prompts and refer back to earlier evidence.

Keep [staff notes and data checks](teacher_26_27/teacher-guide.md) separate from student materials. Check the extension on a college machine and agree form customisation evidence with the internal verifier before delivery.
