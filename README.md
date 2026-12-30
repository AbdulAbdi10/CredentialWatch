# CredentialWatch • Company demo

Extract the ZIP. Open index.html in a browser that allows local storage, or upload index.html, style.css, accounts.js, app.js and shield.svg together at the root of your GitHub Pages publishing branch. Keep index.html lowercase. No build or configuration is required. The README is optional.

For an existing deployment replace the previous site files. Remove obsolete add.html, entry.js, config.js and any previously uploaded samples or Google setup files from the published folder. Keep unrelated files such as CNAME. The previous local records are not migrated because they have no company assignment. Export any fictional records you want to keep before upgrading. This version does not connect to Google or change any existing Google files.

For a new repository select Settings > Pages > Deploy from a branch > main > /(root) > Save. After deployment refresh the site. Use the same browser profile and URL for the entire walkthrough.

## Five-minute walkthrough

1. Choose Platform admin, admin@credentialwatch.example, code 9000.
2. Create Company C. It is selected in Grant access. Enter a fictional email such as team@c.example and an invented code of four or more characters. Click Grant access. No email is sent.
3. Sign out. Select Company C. Only its active accounts appear. Select the account and enter the assigned code. The new register starts empty.
4. Add a fictional credential. Edit the date, prepare a reminder or export visible records. Each company account is a manager with access to all records for that company. There is no employee self-service role.
5. Sign out. Try Company A with 1111 or Company B with 2222. Each has two accounts, four fictional staff and eight credentials. Each company has its own local record list.
6. As Platform admin select Revoke or Restore beside an account. Revoke removes the email from sign-in without deleting records. Other open tabs on this site reload when access changes. Sign in again after a refresh.

Due soon includes today through 30 days ahead. Counts are credentials. The app drafts reminders only. Admin manages accounts without a staff register.

## Limits

Fictional data only. Demo codes are visible and stored in plain text. All visitors can use the sample admin. Browser storage can be inspected and changed. There is no real authentication, company confidentiality, invitation delivery or cross-device synchronization. A different browser receives its own demo. Use one tab for changes. To reset, remove only local storage keys starting with cw3. for this site and reload.

For production use ASP.NET Core Identity and server-side role checks. Resolve the company from authenticated membership on every read, write, export and reminder. Scope SQL Server queries and foreign keys by company ID. Recheck revoked access, audit changes and test cross-company denial before using real records.
