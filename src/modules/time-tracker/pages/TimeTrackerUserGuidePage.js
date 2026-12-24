import fs from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import DocumentationView from "@/modules/psbpages/documentation/pages/DocumentationView";
import TimeTrackerGuidePreview, {
  TIME_TRACKER_GUIDE_PREVIEW_IDS,
} from "../components/TimeTrackerGuidePreview";
import { loadCurrentUserPermissionsData } from "../data/timeTracker.actions";

export const dynamic = "force-dynamic";

const GUIDE_MANIFEST = [
  {
    id: "time-tracker-user-guide",
    title: "Time Tracker User Guide",
    icon: "clock",
    sections: [{ id: "user-guide", title: "User Guide" }],
  },
];

export default async function TimeTrackerUserGuidePage() {
  const permissions = await loadCurrentUserPermissionsData();
  if (permissions.status === "no-session") {
    redirect("/login?redirect=/time-tracker/user-guide");
  }

  const content = await fs.readFile(
    path.join(process.cwd(), "docs", "12-time-tracker-user-guide", "user-guide.md"),
    "utf-8",
  );

  return (
    <DocumentationView
      appearance="guide"
      manifest={GUIDE_MANIFEST}
      initialSection={{
        id: "user-guide",
        title: "User Guide",
        chapterId: "time-tracker-user-guide",
        chapterTitle: "Time Tracker User Guide",
        content,
      }}
      title="Time Tracker User Guide"
      guidePreviewComponent={TimeTrackerGuidePreview}
      guidePreviewIds={TIME_TRACKER_GUIDE_PREVIEW_IDS}
    />
  );
}
