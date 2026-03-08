export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RouteConfig {
  url: string;
  method: HttpMethod;
}

export const ROUTES = {
  payment: { url: "/payment", method: "POST" },
  getPayments: { url: "/payment/list", method: "GET" },
  getPaymentById: { url: "/payment/:id", method: "GET" },
  //   updatePayment: { url: "/payment/:id", method: "PATCH" },
  //   deletePayment: { url: "/payment/:id", method: "DELETE" },
} as const satisfies Record<string, RouteConfig>;

export type RouteKey = keyof typeof ROUTES;
