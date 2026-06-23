import { KpiCards } from "@/components/kpi/kpi-cards";

export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <KpiCards />
    </section>
  );
}
