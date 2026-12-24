# Time Tracker User Guide

This guide explains the main Time Tracker features in everyday terms. Use **On this page** to jump to a section.

[Back to Time Tracker](/time-tracker)

> **Quick tip:** Time Tracker uses Central Time (Dallas). Clock In, Clock Out, breaks, and schedule times are recorded in Dallas wall-clock time.

## Start here

Time Tracker has areas for employee time, timesheet review, approvals, and administration. The links available in the sidebar depend on your assigned role.

**What to know:** A missing tab usually means your account is not assigned to that role. It does not mean the feature is broken.

**Employee roles:** Use Logs to review time and submit your own timesheet.

**Admin roles:** Manage employee time and configure schedule models and edit reasons.

**Approver roles:** Review, approve, or return submitted timesheets.

## Clock In and Clock Out

### How to: Record the start and end of work

**Use this when:** You are beginning or ending a work session.

**Find it:** Use the Clock In or Clock Out button in the Time Tracker sidebar.

:::guide-control clock-in-out
:::

1. Confirm that an administrator assigned your schedule model.
2. Choose **Clock In** when you begin work.
3. Work normally during the open session.
4. Choose **Clock Out** when you finish work.

**You should see:** The button changes from **Clock In** to **Clock Out**, then back after you clock out.

**If it doesn’t work:** Clock In may be unavailable until a schedule model is assigned. If a session is already open, use **Clock Out**.

## Logs

### How to: Review a week of time

**Use this when:** You need to review the days and hours recorded for a workweek.

**Find it:** Open **Logs** and use the previous, next, or date controls above the time table.

:::guide-control logs-week
:::

1. Open **Logs**.
2. Use the left and right arrows to move between weeks.
3. Choose the date control to jump to the week containing a date.
4. Review Clock In, break, and Clock Out entries for each day.

**You should see:** A table for Monday through Sunday with the hours and status for the selected week.

**If it doesn’t work:** If no row appears for a day, no time entry has been recorded for that day.

### How to: Add or edit time entries

**Use this when:** A punch is missing or a recorded clock time needs correction.

**Find it:** Use the edit or add controls on the Logs table.

:::guide-control edit-time
:::

1. Open the week that contains the time entry.
2. Choose **Edit** on the entry you want to change, or choose the add-time control.
3. Correct the Clock In and Clock Out dates and times.
4. Select an edit reason when requested.
5. Choose **Save**.

**You should see:** The entry updated and the week totals recalculated.

**If it doesn’t work:** For a night shift, set an independent Clock Out date on the following day. Editing may be unavailable after a timesheet is locked or returned for an action you cannot perform.

### How to: Understand the timesheet summary

**Use this when:** You want to review regular hours, overtime, and the workweek status.

**Find it:** The Timesheet Summary appears beside the Logs table.

:::guide-control timesheet-summary
:::

The summary shows work schedule details, regular hours, overtime hours, total hours, and the approval workflow state.

**What to know:** Fixed schedules use scheduled work rules and overtime calculations. Flexible schedules use elapsed actual time from Clock In to Clock Out.

### How to: Submit or recall a timesheet

**Use this when:** Your week is complete and ready for approval, or you need to return it to yourself for changes.

**Find it:** Use the submission controls in the Timesheet Summary.

:::guide-control submit-timesheet
:::

1. Review every entry and the week total.
2. Add remarks for the approver if needed.
3. Choose **Submit Timesheet**.
4. If the timesheet is recallable, choose **Recall Timesheet** to reopen it for editing.

**You should see:** The workflow status update to submitted, approved, returned, or recalled according to the action.

**If it doesn’t work:** Required time may be missing, or the timesheet may be locked after approval.

## Timesheets

### How to: Review timesheets

**Use this when:** An administrator needs to review submitted or historical timesheets.

**Find it:** Open **Timesheets** in the sidebar.

:::guide-control timesheets
:::

1. Open **Timesheets**.
2. Select the employee or workflow view you need.
3. Open a timesheet to review its summary and entries.
4. Use print controls when a printable copy is available.

**You should see:** Timesheets filtered by employee or workflow status with their details available for review.

**If it doesn’t work:** Confirm that your account has the Admin role. Available print actions vary by timesheet state.

## Approvals

### How to: Approve or return a submitted timesheet

**Use this when:** You are responsible for reviewing an employee’s submitted time.

**Find it:** Open **Approvals**. Pending items may show a notification dot in the sidebar.

:::guide-control approvals
:::

1. Open **Approvals**.
2. Choose an employee’s submitted timesheet.
3. Review the time entries, hours, remarks, and workflow stage.
4. Choose **Approve** to accept the stage, or **Return** to send it back for correction.

**You should see:** The workflow status change and the item move out of the pending approval list according to the workflow.

**If it doesn’t work:** You must have the Timesheet Approver organization role. Returned or recalled items remain with the employee until they submit again.

## Manage Time For

### How to: Manage time for another employee

**Use this when:** An administrator needs to add or correct time on behalf of an employee.

**Find it:** Open **Manage Time For…** in the sidebar.

:::guide-control manage-time
:::

1. Open **Manage Time For…**.
2. Select the employee.
3. Choose the week or date you need.
4. Add or edit the employee’s time entry.
5. Save the change and review the recalculated totals.

**You should see:** The employee’s week open in the employee-style Logs view without Clock In and Clock Out controls.

**If it doesn’t work:** This tab is available only to Admin users. The employee must have a work schedule before time can be managed.

## Setup for administrators

### How to: Assign employee hours and schedule models

**Use this when:** You need to configure which schedule model and weekly target apply to an employee.

**Find it:** Open **Setup**, then choose **Employee Hours**.

:::guide-control setup-hours
:::

1. Open **Setup**.
2. Choose **Employee Hours**.
3. Find or select the employee.
4. Assign a schedule model.
5. Confirm or update the employee’s weekly hours target.
6. Save the change.

**You should see:** The employee linked to the selected model and hours target.

**If it doesn’t work:** An employee cannot use Clock In until an active schedule model is assigned.

### How to: Create or maintain schedule models

**Use this when:** You need to define the expected Clock In, break, and Clock Out pattern for employees.

**Find it:** Open **Setup** → **Schedule Models**.

:::guide-control setup-models
:::

1. Open **Setup**.
2. Choose **Schedule Models**.
3. Create a model or edit an existing model.
4. Enter the model name and mode.
5. For each scheduled day, enter Clock In, Break Start, Break End, and Clock Out as needed.
6. Save and activate the model.

**Fixed mode:** Scheduled hours determine the expected weekly target and overtime rules.

**Flexible mode:** Actual elapsed Clock In-to-Clock Out time is used. Optional scheduled days can help display a preferred schedule.

**What to know:** A time earlier than the previous time in a day can represent the next day. For example, Clock In at 22:00 and Clock Out at 07:00 is a night shift.

**If it doesn’t work:** Confirm that required model fields are valid and that the model is active before assigning it to employees.

### How to: Manage edit reasons

**Use this when:** Administrators need to control the reasons users can select when correcting time.

**Find it:** Open **Setup** → **Edit Reasons**.

:::guide-control setup-reasons
:::

1. Open **Setup**.
2. Choose **Edit Reasons**.
3. Add a reason or open an existing reason.
4. Activate or deactivate the reason as needed.
5. Save the change.

**You should see:** Active reasons available in the Edit Time Entry workflow and inactive reasons excluded.

**If it doesn’t work:** An employee may not see an edit reason until it is active and the account has permission to edit time.
