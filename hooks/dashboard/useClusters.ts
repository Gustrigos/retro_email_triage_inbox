"use client";

import { useEffect, useState } from "react";
import type { EmailCluster } from "@/types";

type UseClustersResult = {
  clusters: EmailCluster[];
  loading: boolean;
  error: string | null;
  setClusters: React.Dispatch<React.SetStateAction<EmailCluster[]>>;
};

async function fetchClustersViaBackend(numClusters?: number): Promise<EmailCluster[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
  const url = `${baseUrl}/api/clusters`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ num_clusters: typeof numClusters === "number" ? numClusters : 3 }),
  });
  if (!res.ok) throw new Error("Failed to cluster emails");
  const data = await res.json();
  const mapped: EmailCluster[] = (data.clusters || []).map((c: any) => ({
    id: String(c.cluster_id),
    title: c.cluster_name,
    description: c.description,
    emailCount: c.email_count,
    sampleSubjects: (c.emails || []).slice(0, 5).map((e: any) => e.subject).filter(Boolean),
  }));
  return mapped;
}

export function useClusters(): UseClustersResult {
  const [clusters, setClusters] = useState<EmailCluster[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchClustersViaBackend()
      .then(setClusters)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { clusters, loading, error, setClusters };
}


