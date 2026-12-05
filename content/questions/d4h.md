---
title: Do we need D4H?
description: Yes, with one exception. SAR Duty works from your team's records in D4H, and your team keeps using D4H. A team without D4H can use SAR Duty Records, which is experimental.
weight: 4
lastmod: 2026-12-04
keywords: [Decisions for Heroes, alternative, replace, switch, migrate, import, sync, integration, connect, API, token, permission, no D4H]
---

SAR Duty copies your team's members, activities, attendance, groups, qualifications, and equipment from D4H, and works from that copy. D4H stays your team's system of record.

## What SAR Duty needs from D4H

- **A D4H team.** In D4H's America, Canada, Europe, or Pacific region.
- **An access key.** A D4H member with Owner or Editor access creates it in D4H, and you paste it in when you sign up. SAR Duty uses that one key for everything it reads from D4H and sends to it.
- **You, as an Owner or Editor.** SAR Duty checks that the email you sign up with belongs to a current Owner or Editor on the team.

The best key comes from a D4H member named "SAR Duty" with Owner access, not from a person. D4H then shows SAR Duty's changes under that name, and the key keeps working when people leave the team.

An Editor's key works for everything but one job: adding, changing, and deleting custom fields.

The steps: [Sign up your team](/start/sign-up/).

## Do we keep using D4H?

Yes. SAR Duty's [terms](https://sarduty.com/terms) say to keep D4H as your system of record.

- **SAR Duty follows D4H.** It copies what changed every 10 minutes, and everything every night. Most changes made in D4H show in SAR Duty within 10 minutes. A few wait for the night.
- **D4H decides who is a team admin.** Every Owner and Editor on your D4H team is a team admin in SAR Duty, matched by their email. Someone who stops being one in D4H stops being a team admin in SAR Duty within 10 minutes.
- **Some jobs stay in D4H.** SAR Duty cannot add a member or set their access. It cannot delete an activity. It cannot add, rename, or delete a qualification. It cannot add or delete an equipment item, and changes only an item's status, barcode, and field answers.
- **SAR Duty sends some changes to D4H.** Attendance is the main one. The whole list: [What does SAR Duty change in D4H?](/questions/d4h-changes/)

## A team without D4H

SAR Duty Records, at records.sarduty.com, keeps a team's records in place of D4H. SAR Duty reads and changes it with an access key, as it does D4H.

- **It is experimental.** That is the sign up page's own word: "an experimental place to keep your team's records". Weigh that before you make it your team's only record.
- **A Records admin approves each team.** A team admin signs the team up at records.sarduty.com and waits for approval. Then they create a key on its API keys page.
- **You sign up to SAR Duty the same way.** Select **SAR Duty Records (experimental)** as the **Region** and paste the Records access key.
- **You keep your records in SAR Duty.** With no D4H to change them in, a Records team adds and changes its members, activities, qualifications, groups, equipment, and places on SAR Duty's own pages.

**Try a demo** on [sarduty.com](https://sarduty.com) makes a made-up team whose records are in SAR Duty Records. It asks for no email, and the demo is deleted 3 days after you first open it.

Next: [What does SAR Duty change in D4H?](/questions/d4h-changes/)
