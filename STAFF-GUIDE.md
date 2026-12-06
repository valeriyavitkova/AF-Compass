# AF Compass: staff guide

Students see three things that staff control: the messages (the Need to know screen), the dates, and the text that describes each year and term. All three are spreadsheets. You never touch the app itself.

## Posting a message to Need to know (the app's message screen)

Add a row to `data/messages.csv` (or to the Messages tab of the Google Sheet, if that is set up). One row is one message. The columns:

| Column | What to put | Example |
|---|---|---|
| id | Anything unique, letters and numbers. Students' "read" marks are tied to it, so don't reuse ids | `co-2026-12-04` |
| date | The date it should appear, as YYYY-MM-DD. Future dates are held back until the day | `2026-12-04` |
| from | Course Office, Course Director, Personal tutors, Careers team, Students, Industry partner | `Course Office` |
| type | Deadline, Opportunity, Event, Wellbeing, How things work, Student tip | `Deadline` |
| priority | Must read, or Good to know | `Must read` |
| year | All, 1, 2 or 3 | `2` |
| pinned | yes to keep it at the top; otherwise leave empty | `yes` |
| title | Short and specific. Say what, not "Important!" | `Coursework submissions, week 11` |
| body | The message. Three sentences is usually enough. Say what the student should do | |
| link | Optional web address, for example a Moodle page | `https://moodle...` |

Rules that keep Need to know worth opening:

- Three or four posts a week per year group is the ceiling. More than that and students stop reading.
- Must read is for things with a consequence if missed: deadlines, registration, attendance. Everything else is Good to know.
- Pin at most two messages at a time.
- Write as a person. "Submission times are on each module's Moodle page" beats "Students are reminded that".
- Never post anything personal about a student, and nothing you wouldn't put on a noticeboard. There is no login; the messages are public to anyone with the link.
- Student tips: when a student suggests a tip through the app, it arrives with you by email or in the feedback form. If it is good, post it with from = Students. No names unless the student asks.

## Changing the dates and events

`data/events.csv`, one row per event:

| Column | What to put |
|---|---|
| year | 1, 2 or 3 |
| term | Autumn, Spring or Summer |
| date | YYYY-MM-DD |
| title | What it is |
| detail | Where, when, what to bring (optional) |
| strand | Study, Career, Growth or People |
| meeting | For personal tutor group meetings only: 1, 2, 3 or 4. This drives the "prepare for your meeting" checklist. Leave empty otherwise |

## Changing what a year or term is about

`data/content.csv`, one row per year and term (nine rows). Each strand has three cells:

| Columns | What they hold |
|---|---|
| year, term | 1, 2 or 3; Autumn, Spring or Summer |
| yeartitle, yearsummary | The title and one line summary shown at the top of the year |
| about | What this term is about, one or two sentences, shown on Home and in Journey |
| study, career, growth, people | The short paragraph for each strand (How to study here, Building your career, Growing as a person, Finding your people) |
| study_tips, career_tips, growth_tips, people_tips | Tips for that strand this term, one per line in the cell (three is plenty) |
| study_do, career_do, growth_do, people_do | Things to do this term, one per line. Each appears with a "+ Goal" button so a student can add it to their own goals in one tap. Write them as actions a student can tick off: "Book a CV check on CareersHub", not "Think about your CV" |

To put several items in one cell, press Alt+Enter (Excel) or Ctrl+Enter (Google Sheets) between them. Keep the promise test in every cell: describe what the student does, never an outcome they will get.

## Editing on GitHub

Open the file on github.com, click the pencil, make the change, click Commit changes. The site updates within a couple of minutes. Spreadsheet files can also be downloaded, edited in Excel, saved as CSV (UTF-8) and uploaded again over the old file.

## Using a Google Sheet instead (recommended for the messages)

This lets the Course Office post from a normal spreadsheet with no GitHub at all.

1. Create a Google Sheet with three tabs named Messages, Content, Events. Paste in the contents of the three CSV files (File, Import, for each).
2. For each tab: File, Share, Publish to web. Choose the tab, choose **Comma-separated values (.csv)**, click Publish and copy the link.
3. In `config.js` on GitHub, paste the three links into `messagesUrl`, `contentUrl` and `eventsUrl`, keeping the quotes. Commit.
4. From then on, a new row in the sheet appears in the app within a few minutes. Only people you share the sheet with can edit it.

## Term dates and the feedback form

Both are in `config.js`. Set `feedbackUrl` to your Qualtrics or Microsoft Forms link and the Have your say section shows a button to it. Update the term dates each September so "week 5 of 11" stays right.
