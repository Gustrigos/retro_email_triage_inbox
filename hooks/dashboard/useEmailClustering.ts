"use client";

import { useCallback, useState } from "react";
import type { ApiEmail, EmailCluster } from "@/types";

export type UseEmailClusteringResult = {
  clusters: EmailCluster[];
  totalEmails: number;
  processingTimeMs: number;
  loading: boolean;
  error: string | null;
  clusterEmails: (emails: ApiEmail[], numClusters?: number) => Promise<void>;
};

export function useEmailClustering(defaultNumClusters?: number): UseEmailClusteringResult {
  const [clusters, setClusters] = useState<EmailCluster[]>([]);
  const [totalEmails, setTotalEmails] = useState<number>(0);
  const [processingTimeMs, setProcessingTimeMs] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clusterEmails = useCallback(async (emails: ApiEmail[], numClusters?: number) => {
    setLoading(true);
    setError(null);
    try {
      const url = `/api/clusters`;
      const body = {
        num_clusters: typeof numClusters === "number" ? numClusters : defaultNumClusters,
      } as const;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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
      setClusters(mapped);
      setTotalEmails(data.total_emails || 0);
      // Convert seconds to ms if value looks like seconds; backend says float, assume seconds
      setProcessingTimeMs((data.processing_time || 0) * 1000);
    } catch (err: any) {
      setError(err?.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [defaultNumClusters]);

  return { clusters, totalEmails, processingTimeMs, loading, error, clusterEmails };
}


