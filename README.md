# AF Compass

A guide to university life for the BSc Accounting and Finance degree at Bayes Business School. It runs as a web page that students add to their phone's home screen. There is no login and no server: the app is one page, and everything students read comes from three spreadsheet files in the `data` folder (or from a Google Sheet, see STAFF-GUIDE.md).

## What is in this folder

| File | What it is | Who edits it |
|---|---|---|
| `index.html` | The app | Nobody, normally |
| `config.js` | Settings: term dates, feedback form link, where the data comes from | Course Director, once a term |
| `data/messages.csv` | Need to know, the message screen: what the Course Office, Course Director, tutors and Careers want students to see | Course team, weekly |
| `data/content.csv` | What each year and term is about, in the four strands | Course Director, once a year |
| `data/events.csv` | Key dates and events by year and term | Course Office, once a term |
| `manifest.webmanifest`, `icon-*.png`, `icon.svg` | Makes it installable on a phone with an icon | Nobody |
| `STAFF-GUIDE.md` | How to post a message and change the content | Read it first |

## Putting it online with GitHub Pages (about ten minutes)

1. Create a free account at github.com if you don't have one.
2. Click the **+** at the top right, then **New repository**. Name it `af-compass`. Choose **Public** (see the note below) and click **Create repository**.
3. On the new repository page click **uploading an existing file**. Drag everything in this folder into the browser window, including the `data` folder. Click **Commit changes**.
4. Go to **Settings** (the tab on the repository), then **Pages** in the left menu. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**. Click **Save**.
5. Wait a minute or two, then refresh the Pages settings. The address will appear at the top, in the form `https://YOURNAME.github.io/af-compass/`.
6. Open that address on your phone. On iPhone tap Share then **Add to Home Screen**; on Android use the browser menu and **Add to Home screen**. It now opens like an app.

To change anything later, open the file on GitHub, click the pencil icon, edit, and click **Commit changes**. The live site updates within a minute or two.

**Public or private.** GitHub's free plan only publishes Pages from a public repository, which means anyone can see the files, including the content. For a trial that holds noticeboard information only, that is usually acceptable. If you want the files private, either use GitHub Pro (free for educators through GitHub Education, education.github.com/teachers) or use Netlify instead (below), which keeps the source private and only exposes the site itself.

## Alternative: Netlify (two minutes, source stays private)

1. Go to app.netlify.com/drop and drag this whole folder onto the page. A site address appears immediately.
2. Create a free Netlify account when prompted so the site stays up and you can update it. Updating is the same drag and drop.

## Keeping the app current

- Weekly: add messages (rows) to `data/messages.csv` (or the Google Sheet). See STAFF-GUIDE.md.
- Start of each term: check `data/events.csv` and the term dates in `config.js`.
- Start of each year: review `data/content.csv`.

## Notes for whoever maintains it

- The app works offline once loaded, except for new messages, which need a connection.
- Everything a student types (goals, notes, suggestions) stays in their own browser. Nothing is sent anywhere.
- If a data file is missing or broken, the app still runs and shows the built-in text with an empty Need to know screen, so a bad edit never takes the app down.
- To test what students see on a given date, set `demoDate` in `config.js` and clear it afterwards.
