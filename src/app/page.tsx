import { AppShell } from "@/components/shell/AppShell";

// Single route. All module switching happens in memory inside <AppShell/> —
// the URL path never changes and no query strings are added (anti-history-leak).
export default function Page() {
  return <AppShell />;
}
