---
title: Who sees our team's data?
description: Your team admins see all of it, and so can SAR Duty's 2 site admins. Members and organization admins see a set part. The server and database are in Canada, and SAR Duty does not sell data or show ads.
weight: 6
lastmod: 2026-12-04
keywords: [privacy, security, confidential, personal information, hosting, residency, backup, third party, subprocessor, Claude, Anthropic, artificial intelligence, cancel, close account, leave, export]
---

<!-- cspell:ignore WESARA -->

SAR Duty holds a copy of what your team keeps in D4H, and a few things of its own, such as scans at the door. Your team decides what is in D4H, and is responsible for its members' data.

SAR Duty's own statements are its [privacy page](https://sarduty.com/privacy) and its [terms](https://sarduty.com/terms). This page adds detail to them.

## Who sees what

- **Team admins.** Every member with Owner or Editor access in D4H. They see everything SAR Duty holds for your team, with contact details and emergency contacts.
- **Members.** No member can log in until a team admin turns on **Member logins**, in Team settings under **Features**. Members then see each other's names, photos, attendance, groups, and qualifications. Phone numbers, addresses, emails, and emergency contacts stay with team admins. A member sees their own.
- **Organization admins.** Only when your team belongs to an organization, such as an association. They see each team's totals, never members' names or contact details.
- **SAR Duty site admins.** They run SAR Duty and can see every team's data. There are 2 today, named on the [privacy page](https://sarduty.com/privacy). They look at team data only to run, fix, support, secure, or improve SAR Duty, or to look into a security problem, misuse, or failure. They share it only when the law requires it.
- **Anyone holding a member's ID card.** The card's code opens SAR Duty's verify site with no login. What it shows is listed below.
- **Nobody else.** SAR Duty does not sell data, show ads, or use tracking cookies. The companies it runs on are listed below.

In Team settings, **Admins** lists everyone who can open your team.

![Team settings, Admins. Three lists: Coast Range SAR's team admins, WESARA's organization admins, and SAR Duty site admins](questions-admins.png)

## What an ID card shows

Scanning a card's QR code, or typing its code at the verify site, shows:

- **For a current member.** Their name, photo, team, and organization, the month they joined, the month the card is valid until, and the qualifications on the card.
- **For someone no longer active.** Their name and team, marked not active, with no photo.
- **For a cancelled card.** That it was cancelled. Nothing about the member.

A card's code is 10 random characters. A tax credit letter carries a code too. Anyone with the letter can check it at the verify site, which shows the member's name, the year, the hours, and your team's name.

## Where it is kept

- **The server and database are in Canada.** Today that is one server in Toronto, run by Fly.io.
- **The backup is at Cloudflare.** The whole database is copied there as it changes. SAR Duty does not encrypt that copy itself. Cloudflare encrypts it at rest.
- **Access keys are encrypted.** Your team's D4H access key is encrypted in the database. The rest, members' details included, is not encrypted field by field.
- **Member photos stay in D4H.** SAR Duty reads a photo from your team's records when it shows one, and keeps no copy.

## Other companies

SAR Duty's privacy page says the other services it uses can be anywhere, and get only what they need. These are the ones team data passes through:

- **D4H.** Where your team's records come from, and where SAR Duty's changes go. See [What does SAR Duty change in D4H?](/questions/d4h-changes/)
- **Fly.io.** Runs the server. Its request logs go back about 7 days.
- **Cloudflare.** Holds the backup, and sends every email: login codes, ID card emails, reminders, and tax credit letters with the letter attached.
- **Amazon Web Services.** Stores uploaded files, such as an organization's logo, in Calgary.
- **Twilio.** Texts a login code to someone who logs in with a mobile number. It gets the number and the code.
- **Mapbox.** Finds places and draws maps for activities. On a team with **Travel** on, it also gets the home address of each member who attended an incident, with no name, to work out the driving distance. A team admin turns Travel on.
- **Google and Apple.** Google gets a member's ID card when the member adds it to Google Wallet. For Apple Wallet, the phone fetches the card from SAR Duty, and Apple carries only the notice that a card changed.
- **Honeybadger.** Gets error reports. SAR Duty removes keys, tokens, codes, and the fields that hold personal details first. A report can name the account that hit the error.
- **Anthropic.** Only for AI writing, below.

## AI writing

A team admin can describe a report and have SAR Duty's AI writing write it. The request goes to Anthropic's Claude API, in the United States.

- **What is sent.** What the team admin typed, the report's query, your team's name, and its names for its groups, qualifications, tags, and custom fields. When it writes a form, it also sends the agency's blank form, never a filled one.
- **What is never sent.** A member, an activity, a row, or a count from your team's records.
- **What is kept.** SAR Duty keeps the words of each request for 90 days.
- **Who can use it.** SAR Duty's site admins choose: nobody, themselves only, or every team and organization admin. A team has no switch of its own.

## Leaving SAR Duty

Your team can stop at any time. There are two parts, and a team admin can do only the first.

1. Delete the access key in D4H. SAR Duty can then neither read your team nor send it a change. Its copy stays.
2. Email [privacy@sarduty.com](mailto:privacy@sarduty.com) and ask to have your team deleted. A SAR Duty site admin deletes it.

Deleting a team removes everything SAR Duty holds for it. Nothing in D4H changes, and the team can sign up again.

## Good to know

- **A deleted team is not gone at once.** The server keeps a copy for 7 days, in case the delete was a mistake. A backup made before the delete still holds the team's data. Ask [privacy@sarduty.com](mailto:privacy@sarduty.com) how long backups are kept.
- **Logins outlast a team.** A login is only an email, and may reach another team, so deleting a team leaves it.
- **A member deleted in D4H stays in SAR Duty.** Members and activities are never removed from SAR Duty's copy, because attendance and tax credit letters point at them. A member deleted in D4H is marked retired and keeps their contact details.
- **Logins are recorded for 90 days.** Each login and each try, with the email or number typed and the IP address.
- **One person's data.** To fix it, change it in D4H, and SAR Duty follows. To have it removed from SAR Duty, email [privacy@sarduty.com](mailto:privacy@sarduty.com).

Next: [Sign up your team](/start/sign-up/)
