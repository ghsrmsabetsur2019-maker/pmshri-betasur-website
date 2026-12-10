# PM Shri Karnataka Public School, Betasur: School Website

The official website of **PM Shri Karnataka Public School, Betasur** (Savadatti Taluk, Belagavi District, Karnataka). It is a bilingual (Kannada / English) static website with a small Google Sheets backend for admission enquiries, contact messages, notices and a staff portal.

- **Live site:** https://pmshri-betasur.ghsrmsabetsur2019.workers.dev
- **Hosting:** Cloudflare Workers (static assets), connected to this GitHub repository
- **Backend:** Google Apps Script + a private Google Sheet

> A step-by-step guide for school staff (in English and Kannada) is in the *Staff Handover Guide*. This README is for whoever looks after the code.

---

## What the site does

- Bilingual pages: every line of text exists twice, with `t-en` (English) and `t-kn` (Kannada), and a toggle switches between them.
- Accessibility and comfort: text-size buttons, dark mode, skip link, keyboard focus styles.
- Admissions: online enquiry form, eligibility and documents information, free schemes and scholarships, downloadable forms (PDF), application status page.
- Notices: loaded from a published Google Sheet tab, so staff can add notices without touching the code.
- Gallery with filters and a photo viewer, staff page, facilities, academics, contact page with map.
- Staff Portal: password-protected page where the Principal and teachers see applications and messages, update status, search, sort and export to CSV.
- Installable on phones (PWA): `manifest.json` and `sw.js`.

Optional add-ons, if they have been added to the repo: `chatbot.js` (offline FAQ assistant), `student-corner.html` (study resources for classes 9 and 10), `poster.html` (printable admission poster with QR code).

---

## Project structure

```
index.html, about.html, academics.html, admissions.html,
facilities.html, staff.html, notices.html, downloads.html,
gallery.html, contact.html            Public pages
staff-portal.html + staff-portal.js   Staff Portal (login, applications, messages)
application-status.html               Parents check an application by phone number
privacy.html                          Privacy policy
404.html                              Page shown for unknown addresses

styles.css                            All styling (light and dark mode, mobile)
script.js                             Shared behaviour: menu, language, font size,
                                      dark mode, forms, notices loader, PDF preview,
                                      gallery viewer
sw.js, manifest.json                  Offline support and "install app"
wrangler.jsonc                        Cloudflare configuration
sitemap.xml, robots.txt               Search engine files

images/                               Logo and school photos
  gallery/                            Gallery photos (sports-01.jpg, ...)
  staff/                              Optional teacher photos
icons/                                App and favicon icons
downloads/                            PDFs (see names below)
DEPLOYMENT_GUIDE.md                   Original setup notes for the Google Sheet backend
```

---

## Editing the site

There is no build step. Edit the files and commit.

- **Text:** open the page's `.html` file. Change both the `t-en` line and the matching `t-kn` line.
- **Styles:** `styles.css`. Add new rules at the end of the file.
- **Photos:** upload with the same file name to replace. Use lowercase `.jpg` names and keep each photo under about 300 KB.
- **PDFs:** the `downloads/` folder must contain these exact names:
  `admission-form.pdf`, `tc-request.pdf`, `bonafide-request.pdf`, `latest-circular.pdf`, `sdmc-minutes.pdf`.
- **Notices:** add a row in the Google Sheet's *Notices* tab (Date, English text, Kannada text, Show = yes). No code change needed.
- **Menu:** the menu list is repeated on every page, so a new menu item must be added to each page.

### Preview locally

Open `index.html` in a browser, or run a small local server (needed to test the service worker):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Deployment

The repo is connected to Cloudflare Workers.

1. Commit your change to the main branch on GitHub.
2. Cloudflare builds and deploys automatically. This takes about a minute.
3. Check progress in the Cloudflare dashboard under Workers & Pages, then your Worker, then Deployments. A green tick means the new version is live.

`wrangler.jsonc` serves the whole repository folder as static assets (`"directory": "./"`) and shows `404.html` for unknown addresses.

**Important:** the `"name"` in `wrangler.jsonc` must match the Worker's name in the Cloudflare dashboard exactly. If it does not, the build fails and the previous version stays live.

### If a change does not show

1. Confirm the edit is saved in the file on GitHub.
2. Confirm the latest Cloudflare build has a green tick.
3. Open the page in a private window. If it is correct there, the browser or the service worker is showing a saved copy: close the browser completely and reopen it, or clear the site data.

`sw.js` fetches pages, styles and scripts from the network first and only falls back to its saved copy when the phone is offline. Changing `CACHE_NAME` in `sw.js` clears old saved copies.

### Optional: keep non-site files private

Because the whole repo folder is served, files like `wrangler.jsonc` and `DEPLOYMENT_GUIDE.md` are publicly reachable. To hide them, add a file named `.assetsignore` in the main folder:

```
wrangler.jsonc
DEPLOYMENT_GUIDE.md
```

---

## Backend: Google Sheet and Apps Script

Forms and the Staff Portal talk to a Google Apps Script web app attached to the school's Google Sheet.

- **Admission applications:** saved to one tab per class (LKG to 10th, plus "Applications - Other").
- **Contact messages:** saved to a Messages tab.
- **Notices:** a *Notices* tab published to the web as CSV. Its address is `NOTICES_CSV_URL` in `script.js`.
- **Form address:** the Apps Script web app address is `FORM_ENDPOINT` in `script.js`. It is public by design, and the script checks every request.
- **Staff accounts:** created from the Sheet's *Staff Portal Admin* menu. Passwords are stored as salted hashes. Sessions last 12 hours. Five wrong passwords block sign-in for 15 minutes.
- **Spam protection:** a hidden honeypot field on both forms, and a daily limit per phone number.

The Apps Script code lives in the Apps Script editor of the Sheet (Extensions, then Apps Script). After any change to it, redeploy: **Deploy, Manage deployments, Edit, New version**. Otherwise the live site keeps using the old code.

More detail on creating the Sheet and staff logins is in `DEPLOYMENT_GUIDE.md`.

---

## Privacy and safety

- The forms collect children's and parents' personal details. Keep the Google Sheet private: share it only with named staff, never with "anyone with the link".
- Do not commit passwords, keys or exports of the Sheet to this repository.
- Download a backup of the Sheet (File, Download, CSV) every month during admission season.
- Do not publish a child's name or photo without the parents' permission.
- The site uses no analytics or tracking. The optional chatbot answers from a fixed list in the browser and does not send what visitors type anywhere.
- When a staff member leaves, set their Staff Portal account to inactive and remove their access to the Sheet, GitHub and Cloudflare.

---

## Yearly checklist

- Search all files for the academic year (for example `2026-27`) and update it, including the "Latest" bar at the top of each page.
- Review the age rules on the Admissions page.
- Update results on the Academics page and the calendar PDF.
- Update the "Last updated" dates on the Notices and Downloads pages and the year in the footer.
- Check phone numbers and the WhatsApp link everywhere (footer, WhatsApp button, chatbot, poster).
- Replace `REPLACE-WITH-YOUR-DOMAIN` in the page headers, `sitemap.xml` and `robots.txt` with the real address, if it is still there.

---

## Accounts to keep safe

| Account | Controls | Held by |
|---|---|---|
| Google account | The Sheet and Apps Script | School |
| GitHub account | This repository | School |
| Cloudflare account | Hosting | School |

Write down who holds each one and where the recovery phone or email goes. Do not write passwords here.

---

## License

No license has been chosen yet. If the code is to be shared with other schools, add a `LICENSE` file.
