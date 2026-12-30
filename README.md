# CredentialWatch • GitHub Pages starter

Use fictional records only. No login, licensed verification, automated notifications or compliance certification. The hosted site is public. Keep the Google Sheet restricted. Never upload the actual response CSV, API keys or passwords to GitHub.

## 1. Try the dashboard
Extract the ZIP. Open index.html. The sample register contains 16 credentials for eight people. Click any status tile to filter. Due soon includes today through 30 calendar days ahead. Current only means more than 30 days remain. Try Local entry, Edit, Remind, Export CSV and Print. Local demo records use browser storage when available. Reset demo discards local edits. Import CSV accepts sample.csv.

## 2. Create the Google resources once
1. Sign in to the intended Google owner account at https://script.google.com/ and create a New project named CredentialWatch Setup.
2. Replace the contents of Code.gs with all the text in CredentialEntry.gs. Save the project. Choose setupCredentialEntry in the function list and click Run. Review the requested Forms and Sheets permissions and authorize only if appropriate. No web app deployment or trigger is needed.
3. In the execution log, open the private form editor and response spreadsheet links. The script creates a form called CredentialEntry and a spreadsheet called CredentialWatch - Responses. Running the same script in the same project reuses these files. A separate project creates separate files.
4. In the form editor check the three required questions Employee, Credential and Due date. Keep these labels unchanged. Verify the Responses tab links to your new spreadsheet. Keep response summaries off and allow repeat submissions. Publish the form, granting responder access only to your intended testers. Keep the Sheet and form editor restricted. Follow your account's sharing policy.
5. Copy the complete const FORM_URL line from the execution log into config.js replacing the existing line. Alternatively paste the full responder link ending in /viewform between the quotes. Use the long docs.google.com/forms/d/... URL, not a shortened forms.gle URL, /edit or spreadsheet link. The responder URL is visible to site visitors.
6. Open add.html and submit a fictional record. If embedding blocks sign-in, use Open Google Form. Confirm Google's success message and check for a new row under Form Responses 1, not Instructions. The form works independently of GitHub.

## 3. Publish on GitHub
1. Create a repository named CredentialWatch at https://github.com/new using your personal account. Use public visibility for this fictional demo if required by your plan.
2. Upload these seven files directly at the root of main via Add file > Upload files. Do not upload the ZIP or an enclosing directory.
   - index.html
   - add.html
   - style.css
   - app.js
   - entry.js
   - config.js
   - shield.svg
3. Commit. Go to Settings > Pages > Build and deployment. Select Deploy from a branch, main, /(root), Save. Wait for the Pages deployment to finish and open https://YOUR-USERNAME.github.io/CredentialWatch/ . File names are case sensitive.
4. If Add credential still shows setup instructions, inspect the committed config.js and refresh the page. A 404 usually means index.html is outside the selected root or publishing has not finished.

## 4. Review submissions privately
Select the response tab in Google Sheets. Format the Due date column as YYYY-MM-DD for best results. Choose File > Download > Comma-separated values (.csv) for the current sheet. On Overview choose Import CSV and confirm. No files are sent to a server by the importer. US M/D/YYYY also works. Use ISO dates for other locales. The comma-separated file must be below 2 MB.
Each response is a separate credential. Reimporting replaces the view without merging. The imported view lasts until navigation, refresh or reset. Export edits before leaving. The dashboard never writes changes back to Google. Correct the source Sheet separately. Export applies only to visible rows. Google Forms automatically appends submissions even when the dashboard is closed. Remind creates a draft only.
