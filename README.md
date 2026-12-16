# My School Work and Me — Grade 5 Learning Hub

A responsive starter website for a Grade 5 learner to practise school subjects and track learning progress. It is designed to be free and easy to host with GitHub Pages.

## Features
- Student dashboard with six school subjects: Mathematics, English, Natural Sciences, Social Sciences, Afrikaans and Life Skills
- Short practice quizzes with immediate results
- Score tracking, average score and topics to revisit
- Parent dashboard with quiz history and subject progress
- Responsive layout for phones, tablets and computers
- Saves practice results in the browser using localStorage
- No installation or paid service required

## Run locally
Download the repository files and open `index.html` in a web browser.

## Publish with GitHub Pages
1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for GitHub Pages to publish your site. The site URL will appear in the Pages settings.

## Important limitations
This is a front-end demo. Results stay in the same browser on the same device. The Parent Dashboard is a view of local quiz history, not a protected parent login. There is no cloud database, account system, or syncing between devices. Do not enter private personal information or passwords. A secure parent account and cross-device monitoring would need a backend and parent-approved authentication.

## Project files
- `index.html` — page structure and dashboards
- `style.css` — layout, colors and responsive styling
- `app.js` — subject quizzes, scoring and local progress storage

## Future improvements
- Add more curriculum-aligned Grade 5 practice questions
- Add secure parent PIN/account and multi-device syncing
- Add printable weekly progress reports and study goals
- Add more practice modes and topic-specific revision

## Recent family learning features
- South African calendar-based holiday closure screen for the listed 2026–2027 public holidays.
- Christmas break closure from 26–31 December 2026; public holidays are also treated as closure days.
- Learning-day streak foundation: weekends and public holidays are excluded from missed-day penalties.
- Student weekly-test tab-leave incidents are recorded for parent review; a parent can approve a retake.
- Grade 2 Reading Academy with letter sounds, phonics blending, read-along speech and a simple comprehension activity.

## Important status and limitations
These additions currently use browser localStorage/sessionStorage. They do **not** sync between devices, and a parent only sees records saved in the same browser profile. The holiday screen is a front-end display, not secure server-side blocking; a static GitHub Pages site cannot guarantee that pages or files are inaccessible. The calendar list is maintained in code and is not an automatic live government-calendar feed.

Supabase has not yet been connected. Genuine live parent tracking, shared accounts, secure parent approvals, cross-device streaks, server-enforced holiday closure, reliable assessment records, and student-specific data isolation still require a Supabase project, database tables, authentication, and Row Level Security. Do not treat the current browser-only demo as a secure school records system.
