import { BetsTable } from "@/components/bets/bets-table";
import { BetFilters } from "@/components/bets/bet-filters";

export default function BetsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Bets</h1>
      <BetFilters />
      <BetsTable />
    </section>
  );
}
