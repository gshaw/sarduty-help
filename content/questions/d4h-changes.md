---
title: What does SAR Duty change in D4H?
description: SAR Duty reads almost everything in your D4H team and changes a short list, led by attendance. Nothing is sent on a timer. Every change starts with a person, and SAR Duty keeps a record of each one.
weight: 5
lastmod: 2026-12-04
keywords: [write, edit, overwrite, sync back, push, two-way, approve, approval, audit, log, undo, revoke, disconnect, token, API, permissions, read-only, safe]
---

<!-- cspell:ignore Kowal -->

SAR Duty copies your D4H team to work from, and reads far more than it writes. It sends a change to D4H only when someone on your team does something in SAR Duty that needs one.

## What it can change

- **Attendance.** It adds, changes, and removes attendance on an activity: what you send after Take attendance, a member's reply, and the members you add to or remove from an activity.
- **Groups.** It adds, renames, and deletes groups, and adds and removes their members, by hand or from a group rule.
- **Activities.** It adds an activity, and changes its details, its tags, and whether it is published. It records which equipment went out on one.
- **Members.** It changes a member's details and photo, and retires or rejoins a member.
- **Equipment.** It changes an item's status and barcode.
- **Custom fields.** It fills in answers on activities, members, equipment, and the team. With an Owner's key it also adds, changes, and deletes the fields themselves.
- **Awards.** When a team admin accepts a certificate a member sent, it adds the award and its file.
- **Chores.** When a team admin accepts chores, it adds one event for each chore category and month, with its attendance, and publishes it. SAR Duty rebuilds these events each time, so an edit made to one in D4H is replaced.
- **Whiteboard.** It posts, changes, archives, and deletes notes.
- **Your team's logo.** It sets or removes it.

Certificates, Chores, and Whiteboard are features your team turns on itself, in Team settings under **Features**.

The deletes in that list are: an attendance row, a group, a member's place in a group, an item on an activity, a whiteboard note, a custom field, a member's photo, and the logo.

## What it never changes

On a D4H team, SAR Duty cannot:

- add or delete a member, or change a member's access in D4H
- delete an activity
- add, rename, or delete a qualification, or remove an award
- add or delete an equipment item, or change its name, place, or serial number

Refreshing its copy only reads D4H. SAR Duty never changes D4H to match its copy.

## Changes a team admin reviews first

Scans at the door stay in SAR Duty. Nothing goes to D4H until a team admin sends the attendance.

1. On the activity, select **Send attendance**.
2. Select **Review changes**. SAR Duty reads the activity from D4H again and lists each change it would make.
3. Uncheck any change you want to leave out.
4. Select **Send 8 changes**. The button counts the checked changes.

   ![Send attendance lists eleven members. Eight have a change, each with a checked box: five attended and three absent. The button reads Send 8 changes](questions-review.png)

If someone changed a row in D4H after the list was made, SAR Duty skips that row and does not overwrite it.

A group rule works the same way. The group's **Review changes** page lists who the rule would add and remove, and nothing is sent until a team admin selects **Send 1 change**.

![Review changes for the Callout group. One member, Dana Kowal, is to be removed while away. The button reads Send 1 change](questions-group-review.png)

The steps for attendance: [Check and send the attendance](/start/send-attendance/).

## Changes with no review

- **A team admin's own change is sent when they save it.** Adding an activity, changing a member's details, adding someone to a group by hand, and accepting a certificate each go to D4H at once. The form is the review.
- **A member's reply is sent at once.** When a member selects **I'll be there** or **Can't make it**, SAR Duty changes their own attendance on that activity in D4H. No team admin approves it. A reply never adds a member to an activity, and it is refused once the activity starts.
- **A member's own details are sent at once.** On a team with member logins on, a member can change their own mobile number, mailing address, and emergency contacts. These go to D4H with no team admin approving them.

Nothing else sends a change. No timer or overnight job writes to D4H, and a change that fails is not tried again by itself.

## Whose name is on a change

- **In D4H.** A change shows under the D4H member the access key belongs to. This is why the best key comes from a member named "SAR Duty".
- **In SAR Duty.** The **History** tab on each member, activity, and equipment item lists the changes SAR Duty sent for it, with when, where each came from, and the email of the person who sent it. Only team admins see it.
- **Changes made in D4H.** History lists them too, as "Someone outside SAR Duty". D4H does not tell SAR Duty who made them.

SAR Duty keeps D4H's answer for each change: applied, failed with D4H's error, or skipped with the reason.

## The access key

- **One key for each team.** SAR Duty uses it for everything it reads from D4H and sends to it.
- **It acts as the D4H member who made it.** D4H lets the key do what it lets that member do. An Editor's key cannot add, change, or delete custom fields.
- **It is stored encrypted.** SAR Duty never shows it again. You can replace it, not read it.
- **You can see what D4H refuses it.** In Team settings, on **General**, select **Change access key**. The page names who the key belongs to and lists anything D4H refuses. SAR Duty checks every night and when you save a key.

## How to stop

Delete the access key in D4H. D4H then refuses it, and SAR Duty can neither read your team nor send a change. It tries the key again once a night.

SAR Duty keeps the copy it already has. To have that removed, see [Who sees our team's data?](/questions/privacy/)

## Good to know

- **There is no undo.** SAR Duty cannot take back a change it sent, and D4H cannot restore what was deleted.
- **Your team answers for the changes.** SAR Duty's [terms](https://sarduty.com/terms) say your team is responsible for the changes SAR Duty makes in D4H for you.
- **A team on SAR Duty Records is different.** It keeps all its records through SAR Duty, so SAR Duty adds, changes, and deletes more there. See [Do we need D4H?](/questions/d4h/)

Next: [Who sees our team's data?](/questions/privacy/)
