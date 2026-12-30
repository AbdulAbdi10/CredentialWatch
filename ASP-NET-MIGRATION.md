# Moving to ASP.NET Core and SQL Server

Keep the HTML and CSS as a design reference. Replace the sample array, browser storage and CSV snapshots with authenticated API calls. Replace the form iframe with an authenticated Razor or Blazor form. Keep Google read-only during cutover.

## Suggested tables
- Agencies (AgencyId, Name)
- Employees (EmployeeId, AgencyId, DisplayName, ExternalStaffCode). Enforce a unique staff code within an agency. Never match employees by name alone.
- Credentials (CredentialId, AgencyId, EmployeeId, CredentialName, DueDate date, UpdatedUtc datetime2, RowVersion rowversion). Enforce that the employee belongs to the agency with a composite foreign key. Index AgencyId and DueDate.
- AuditEvents (EventId, AgencyId, ActorId, CredentialId, Action, OccurredUtc)
- ReminderDeliveries (CredentialId, DueDate, LeadDays, RecipientId, SentUtc, State). Use a unique key on the first four fields for duplicate prevention.

## Data flow
Map Employee to a verified staff code before import. Map Credential to CredentialName and Due date to a date without time. Preserve the original timestamp and source row in a staging table. Review duplicates manually. Compare source and target counts and retain a rollback copy. Calculate status using the agency's calendar date.

Use ASP.NET Core Identity with MFA and agency-scoped authorization. Derive AgencyId from verified membership on every request. Implement GET and POST /api/credentials, PUT and DELETE /api/credentials/{id} with concurrency checks and audit logging. Validate all input server-side. Test cross-agency access, restore backups and review privacy requirements before introducing real data.
