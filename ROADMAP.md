# ResolvAI Roadmap

Features are built top to bottom. Tick an item (`[x]`) in the same commit that ships it.

- [ ] Ticket attachments: show the uploaded screenshot/file (`attachment_url`, already saved on create) on the ticket detail page
- [ ] Email notification to the assignee when a ticket is assigned (SMTP via env vars, skipped when unset)
- [ ] Comment thread on each ticket (customer and staff replies with timestamps)
- [ ] Customer satisfaction (CSAT) 1–5 rating after a ticket is closed, average shown in Analytics
- [ ] Ticket tags/labels with a tag filter in the admin ticket list
- [ ] Audit log of ticket changes (status, assignee, severity) shown on ticket detail
- [ ] SLA breach report export (CSV) for admins
- [ ] Public status page showing open critical incidents without sign-in
- [ ] Canned responses: staff can save and insert reusable replies
- [ ] Server-side pagination for the ticket list API and UI
- [ ] Bulk status/priority update for selected tickets in the admin list
- [ ] Light/dark theme toggle saved in localStorage
- [ ] Staff availability status (online / away) shown in the employee directory
- [ ] Duplicate ticket merge for admins
- [ ] Due-date field on tickets with overdue highlighting
- [ ] Keyboard shortcuts in the ticket list: j/k to move, enter to open (`/` search and Esc clear are done)
- [x] Knowledge base search with matched-term highlighting
- [x] Analytics export as CSV for each chart
- [ ] Toast notifications for API errors and rate-limit responses
- [x] System health page for admins (API, DB, AI provider status)
- [x] Remember ticket list filters across reloads
- [x] Copy-link button on ticket detail
- [x] Live character count on the ticket description field
