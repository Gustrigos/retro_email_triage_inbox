"use client";

import { Button } from "@/components/ui/button";
import type { EmailCluster } from "@/types";

type ClusterCardProps = {
  cluster: EmailCluster;
  onArchive?: (cluster: EmailCluster) => Promise<void> | void;
  isArchiving?: boolean;
};

export default function ClusterCard({ cluster, onArchive, isArchiving }: ClusterCardProps) {
  return (
    <section className="window-card overflow-hidden min-w-0 border-[2px] border-[--border]">
      <div className="window-chrome">
        <h3 className="window-title font-semibold tracking-tight text-[--ink]">
          {cluster.title}
        </h3>
        <span className="ml-auto text-sm text-muted-foreground">{cluster.emailCount} emails</span>
      </div>
      <div className="window-content p-4 sm:p-6 dotted">
        <p className="text-sm mb-3">{cluster.description}</p>
        {cluster.sampleSubjects?.length ? (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {cluster.sampleSubjects.slice(0, 5).map((subject, idx) => (
              <li key={idx} className="truncate" title={subject}>
                {subject}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No sample subjects available.</p>
        )}

        <div className="mt-4">
          <Button
            onClick={async () => {
              if (onArchive) await onArchive(cluster);
            }}
            disabled={isArchiving}
          >
            {isArchiving ? "Archiving…" : "Archive cluster"}
          </Button>
        </div>
      </div>
    </section>
  );
}


