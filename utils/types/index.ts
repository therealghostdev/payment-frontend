export type Payload = Record<string, unknown> | FormData | undefined;

export type ApiStatus = "idle" | "loading" | "success" | "error";

export interface ApiState<T = unknown> {
  data: T | null;
  status: number | null;
  state: ApiStatus; // request lifecycle state
  error: string | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  status: "pending" | "completed" | "failed";
  description?: string;
  createdAt: string;
  updatedAt: string;
}
