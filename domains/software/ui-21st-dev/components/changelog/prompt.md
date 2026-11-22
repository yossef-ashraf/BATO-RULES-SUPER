---
name: changelog
description: Release changelog list with version, date and Added/Improved/Fixed tabs. Use for product update and release-notes pages.
type: component
category: domains/software/ui-21st-dev/components/changelog
---


// --- Component ---
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ChangeType = "Added" | "Improved" | "Fixed";

type Entry = {
  version: string;
  date: string;
  type: ChangeType;
  title: string;
  description: string;
};

const entries: Entry[] = [
  {
    version: "2.4.0",
    date: "Jun 18, 2026",
    type: "Added",
    title: "Global command palette",
    description:
      "Press Command K anywhere to jump to projects, members, or files.",
  },
  {
    version: "2.4.0",
    date: "Jun 18, 2026",
    type: "Improved",
    title: "Faster billing page",
    description:
      "Large workspaces now load the billing view about twice as fast.",
  },
  {
    version: "2.3.2",
    date: "Jun 06, 2026",
    type: "Fixed",
    title: "Workspace rename sync",
    description: "Resolved a rare error when renaming a busy workspace.",
  },
  {
    version: "2.3.0",
    date: "May 30, 2026",
    type: "Added",
    title: "Role-based access",
    description: "Invite teammates as Admin, Editor, or Viewer.",
  },
  {
    version: "2.3.0",
    date: "May 30, 2026",
    type: "Improved",
    title: "Keyboard navigation",
    description: "Dialogs and menus are now fully keyboard accessible.",
  },
  {
    version: "2.2.1",
    date: "May 12, 2026",
    type: "Fixed",
    title: "Sidebar layout shift",
    description: "Toggling the sidebar no longer nudges page content.",
  },
];

const typeVariant: Record<ChangeType, "default" | "secondary" | "outline"> = {
  Added: "default",
  Improved: "secondary",
  Fixed: "outline",
};

const tabs: { value: string; label: string; match?: ChangeType }[] = [
  { value: "all", label: "All" },
  { value: "added", label: "Added", match: "Added" },
  { value: "improved", label: "Improved", match: "Improved" },
  { value: "fixed", label: "Fixed", match: "Fixed" },
];

function EntryRow({ entry }: { entry: Entry }) {
  return (

        <span className="font-mono text-xs font-semibold tabular-nums">          {entry.version}        </span>
