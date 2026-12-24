"use client";

import styles from "@/modules/psbpages/documentation/pages/DocumentationView.module.css";

export const TIME_TRACKER_GUIDE_PREVIEW_IDS = new Set([
  "clock-in-out",
  "logs-week",
  "edit-time",
  "timesheet-summary",
  "submit-timesheet",
  "timesheets",
  "approvals",
  "manage-time",
  "setup-hours",
  "setup-models",
  "setup-reasons",
]);

function PreviewFrame({ label, children }) {
  return (
    <div className={styles.guidePreview} role="region" aria-label={`${label} control example`}>
      <div className={styles.guidePreviewLabel}>Example controls — not interactive</div>
      <div className={styles.guidePreviewCanvas}>{children}</div>
    </div>
  );
}

function Field({ label, value, type = "text" }) {
  return (
    <label className={styles.guidePreviewField}>
      <span>{label}</span>
      {type === "select" ? (
        <select value={value || ""} disabled><option>{value || "Select..."}</option></select>
      ) : (
        <input type={type} value={value || ""} readOnly />
      )}
    </label>
  );
}

export default function TimeTrackerGuidePreview({ previewId }) {
  if (!TIME_TRACKER_GUIDE_PREVIEW_IDS.has(previewId)) return null;

  switch (previewId) {
    case "clock-in-out":
      return (
        <PreviewFrame label="Clock In and Clock Out">
          <div className={styles.guidePreviewCard}>
            <strong>Time Tracker</strong><span>Monday, 8:00 AM</span>
            <button type="button" disabled>Clock In</button>
          </div>
          <div className={styles.guidePreviewNote}>Clock Out appears after an open work session is recorded.</div>
        </PreviewFrame>
      );
    case "logs-week":
      return (
        <PreviewFrame label="Time Log week controls">
          <div className={styles.guidePreviewToolbar}>
            <button type="button" disabled>‹</button>
            <strong>Time Log for Jun 22 – Jun 28</strong>
            <button type="button" disabled>›</button>
            <input type="date" value="2026-06-24" readOnly />
          </div>
          <div className={styles.guidePreviewCard}>
            <div>Mon, Jun 22 — 8:00 AM to 5:00 PM — 8.0h</div>
            <div>Tue, Jun 23 — 8:00 AM to 5:00 PM — 8.0h</div>
          </div>
        </PreviewFrame>
      );
    case "edit-time":
      return (
        <PreviewFrame label="Edit time entry">
          <div className={styles.guidePreviewGrid}>
            <Field label="Clock In Date" value="2026-06-22" type="date" />
            <Field label="Clock In Time" value="08:00" type="time" />
            <Field label="Clock Out Date" value="2026-06-22" type="date" />
            <Field label="Clock Out Time" value="17:00" type="time" />
            <Field label="Edit Reason" value="Select an edit reason..." type="select" />
          </div>
          <div className={styles.guidePreviewActions}>
            <button type="button" disabled>Save</button><button type="button" disabled>Cancel</button>
          </div>
        </PreviewFrame>
      );
    case "timesheet-summary":
      return (
        <PreviewFrame label="Timesheet summary">
          <div className={styles.guidePreviewGrid}>
            <div><strong>Regular</strong><div>40.0h</div></div>
            <div><strong>Overtime</strong><div>2.5h</div></div>
            <div><strong>Total</strong><div>42.5h</div></div>
            <div><strong>Status</strong><div>Not Submitted</div></div>
          </div>
        </PreviewFrame>
      );
    case "submit-timesheet":
      return (
        <PreviewFrame label="Submit timesheet">
          <textarea readOnly value="" placeholder="Remarks for the approver..." />
          <div className={styles.guidePreviewActions}>
            <button type="button" disabled>Submit Timesheet</button>
            <button type="button" disabled>Recall Timesheet</button>
          </div>
        </PreviewFrame>
      );
    case "timesheets":
      return (
        <PreviewFrame label="Timesheets review">
          <div className={styles.guidePreviewTabs}>
            <button type="button" disabled>Submitted</button>
            <button type="button" disabled>Approved</button>
            <button type="button" disabled>Returned</button>
          </div>
          <div className={styles.guidePreviewToolbar}>
            <input readOnly value="" placeholder="Search employee or week..." />
            <button type="button" disabled>Print</button>
          </div>
        </PreviewFrame>
      );
    case "approvals":
      return (
        <PreviewFrame label="Timesheet approvals">
          <div className={styles.guidePreviewCard}>
            <strong>Sample Employee</strong>
            <span>Jun 22 – Jun 28 · 42.5 hours · Pending</span>
            <div className={styles.guidePreviewActions}>
              <button type="button" disabled>Approve</button><button type="button" disabled>Return</button>
            </div>
          </div>
        </PreviewFrame>
      );
    case "manage-time":
      return (
        <PreviewFrame label="Manage Time For">
          <div className={styles.guidePreviewToolbar}>
            <Field label="Employee" value="Select employee..." type="select" />
            <input type="date" value="2026-06-24" readOnly />
          </div>
          <div className={styles.guidePreviewActions}>
            <button type="button" disabled>Add Time Entry</button><button type="button" disabled>Edit</button>
          </div>
        </PreviewFrame>
      );
    case "setup-hours":
      return (
        <PreviewFrame label="Employee Hours setup">
          <div className={styles.guidePreviewTabs}>
            <button type="button" disabled>Employee Hours</button>
            <button type="button" disabled>Schedule Models</button>
            <button type="button" disabled>Edit Reasons</button>
          </div>
          <div className={styles.guidePreviewGrid}>
            <Field label="Employee" value="Sample Employee" type="select" />
            <Field label="Schedule Model" value="Standard 8–5" type="select" />
            <Field label="Weekly Hours Target" value="40" />
          </div>
          <button type="button" disabled>Save</button>
        </PreviewFrame>
      );
    case "setup-models":
      return (
        <PreviewFrame label="Schedule Models setup">
          <div className={styles.guidePreviewGrid}>
            <Field label="Model Name" value="Standard 8–5" />
            <Field label="Mode" value="Fixed" type="select" />
            <Field label="Clock In" value="08:00" type="time" />
            <Field label="Break Start" value="12:00" type="time" />
            <Field label="Break End" value="13:00" type="time" />
            <Field label="Clock Out" value="17:00" type="time" />
          </div>
          <button type="button" disabled>Add Schedule Model</button>
        </PreviewFrame>
      );
    case "setup-reasons":
      return (
        <PreviewFrame label="Edit Reasons setup">
          <div className={styles.guidePreviewToolbar}>
            <Field label="Reason" value="Missed punch" />
            <button type="button" disabled>Add Reason</button>
          </div>
          <div className={styles.guidePreviewCard}>
            <span>Missed punch</span>
            <button type="button" disabled>Deactivate</button>
          </div>
        </PreviewFrame>
      );
    default:
      return null;
  }
}
