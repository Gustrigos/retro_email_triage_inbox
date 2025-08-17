"use client";

import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ClusterCard from "@/components/dashboard/ClusterCard";
import { useClusters } from "@/hooks/dashboard/useClusters";
import type { EmailCluster } from "@/types";

export default function ClusterList() {
  const { clusters, loading, error, setClusters } = useClusters();
  const [archivingId, setArchivingId] = useState<string | null>(null);

  async function handleArchive(cluster: EmailCluster) {
    try {
      setArchivingId(cluster.id);
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
      const res = await fetch(`${baseUrl}/api/archive`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clusterId: cluster.id }),
      });
      if (!res.ok) throw new Error("Failed to archive cluster");
      setClusters(prev => prev.filter(c => c.id !== cluster.id));
    } catch (err) {
      console.error(err);
      alert("Archiving not implemented yet. This is a demo action.");
    } finally {
      setArchivingId(null);
    }
  }

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-9 w-36" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }

  if (!clusters.length) {
    return <p className="text-sm text-muted-foreground">No clusters yet.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {clusters.map(cluster => (
        <ClusterCard
          key={cluster.id}
          cluster={cluster}
          onArchive={handleArchive}
          isArchiving={archivingId === cluster.id}
        />)
      )}
    </div>
  );
}


