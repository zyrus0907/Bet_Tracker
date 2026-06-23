import { CoachPanel } from "@/components/coach/coach-panel";
import { AuditPanel } from "@/components/coach/audit-panel";

export default function CoachPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <CoachPanel />
      <AuditPanel />
    </section>
  );
}
