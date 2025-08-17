// UI cluster type used by current components
export type EmailCluster = {
  id: string;
  title: string;
  description: string;
  emailCount: number;
  sampleSubjects: string[];
};

// Backend models (mirroring Pydantic)
export type ApiEmail = {
  subject: string;
  sender: string;
  recipients: string[];
  content: string;
  html_content: string;
  timestamp?: string | null; // ISO string when present
};

export type ApiEmailCluster = {
  cluster_id: number;
  cluster_name: string;
  description: string;
  emails: ApiEmail[];
  email_count: number;
  keywords: string[];
};

export type ClusterRequest = {
  emails: ApiEmail[];
  num_clusters?: number | null;
};

export type ClusterResponse = {
  clusters: ApiEmailCluster[];
  total_emails: number;
  processing_time: number;
};

