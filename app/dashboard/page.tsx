import Navbar from "@/components/Navbar";
import ClusterList from "@/components/dashboard/ClusterList";
import { Icon } from "@iconify/react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <section className="mb-6">
          <div className="flex items-center gap-2">
            <Icon icon="pixelarticons:dashboard" width={20} height={20} />
            <h2 className="text-lg font-semibold">Clusters</h2>
          </div>
          <p className="text-sm text-muted-foreground retro-smooth">Your last 200 emails grouped into actionable clusters.</p>
        </section>

        <ClusterList />
      </main>
    </div>
  );
}


