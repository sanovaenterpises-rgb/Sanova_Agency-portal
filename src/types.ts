export interface Client {
  id: string;
  name: string;
  reportId: string;
  embedUrl: string;
  contactEmail?: string;
  createdAt: string;
}

export interface AnalystNote {
  id: string;
  clientId: string; // Linked to a specific client
  text: string;
  timestamp: string;
  category: 'insight' | 'todo' | 'issue' | 'comment';
  resolved?: boolean;
}

export interface ReportMeta {
  title: string;
  id: string;
  embedUrl: string;
  sourceType: string;
  lastUpdated: string;
  author: string;
}

