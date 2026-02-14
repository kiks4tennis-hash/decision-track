export type Decision = {
  id: string;
  title: string;
  choice: "do" | "not_do";
  confidence: number;
  result?: "success" | "failure" | "unknown";
  memo?: string;
  created_at: string;
};
