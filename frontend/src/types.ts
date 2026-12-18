export type User = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
};
export type AnalysisStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "unavailable";
export type Analysis = {
  id: number;
  symbol: string;
  market: string;
  timeframe: string;
  status: AnalysisStatus;
  result: Record<string, unknown> | null;
  error_message: string;
  provider_model: string;
  processing_ms: number | null;
  created_at: string;
};
export type Dashboard = {
  analysis_total: number;
  analysis_processing: number;
  analysis_completed: number;
  latest_analyses: Analysis[];
  market_data_status: string;
  signals_status: string;
};
