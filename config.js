/* AF Compass settings. Edit this file and nothing else in the code.
   Text in quotes can be changed; keep the quotes and the commas. */
window.AFC_CONFIG = {

  /* Name shown at the top of the app */
  appName: "AF Compass",
  subtitle: "A guide to university life at Bayes",

  /* WHERE THE WORDS COME FROM.
     By default the app reads the three files in the data folder.
     To let the Course Office edit without touching GitHub, publish a
     Google Sheet to the web as CSV (see STAFF-GUIDE.md) and paste the
     three links here instead. Leave as they are to use the files. */
  messagesUrl: "data/messages.csv",
  contentUrl:  "data/content.csv",
  eventsUrl:   "data/events.csv",

  /* Link to the student feedback form (Qualtrics or Microsoft Forms).
     Leave empty ("") to hide the button. */
  feedbackUrl: "",

  /* Course Office stage addresses shown under Help, by year */
  officeEmails: {
    1: "accug1@citystgeorges.ac.uk",
    2: "accug2@citystgeorges.ac.uk",
    3: "accug3@citystgeorges.ac.uk"
  },

  /* Personal tutor card. Students have different tutors, so by default
     this stays generic and points them to Moodle. */
  tutor: {
    name: "Your personal tutor",
    room: "",
    hours: "",
    email: ""
  },

  /* Term dates for the current academic year. Week 1 starts on the Monday
     given as start. The app works out "week 5 of 11" from these. */
  terms: [
    { key: "autumn", name: "Autumn term",      start: "2026-09-28", end: "2026-12-11", weeks: 11 },
    { key: "spring", name: "Spring term",      start: "2027-01-25", end: "2027-04-09", weeks: 11 },
    { key: "summer", name: "Exams and summer", start: "2027-04-26", end: "2027-09-24", weeks: 22 }
  ],

  /* For demonstrations only: pretend today is this date (YYYY-MM-DD).
     Leave empty ("") for the real date. */
  demoDate: ""
};
